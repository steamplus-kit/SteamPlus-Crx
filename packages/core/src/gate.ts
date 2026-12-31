// Runtime feature gating and state tracking: off -> armed -> loaded | error | timeout.
import { TOPICS, type Bus } from './bus.ts';
import type { Diag } from './diag.ts';
import type { FlagsInstance } from './flags.ts';
import type { FeatureRuntimeState, Registry } from './types.ts';

export const STATES = Object.freeze(['off', 'armed', 'loaded', 'error', 'timeout'] as const);

export interface FeatureMeta {
  uiRoots?: string[];
  onEnable?: () => void;
  onDisable?: () => void;
  [key: string]: unknown;
}

export interface PageGateCounts {
  enabled: number;
  loaded: number;
  armed: number;
  error: number;
  timeout: number;
  off: number;
  total: number;
  features: { id: string; on: boolean; state: FeatureRuntimeState; error: string }[];
}

export interface GateInstance {
  STATES: typeof STATES;
  define(id: string, meta?: FeatureMeta): boolean | null;
  getMeta(id: string): FeatureMeta;
  gate<T>(id: string, fn: () => T): T | null;
  ready(id: string): boolean;
  fail(id: string, err: unknown): string;
  tick(at?: number): string[];
  counts(pageId: string | null | undefined): PageGateCounts;
  stateOf(id: string): FeatureRuntimeState;
  uiRoots(): string[];
  readonly gatedCount: number;
  reset(): void;
}

export function createGate({
  registry,
  flags,
  bus,
  diag,
  clock = () => Date.now(),
  timeoutMs = 30000,
}: {
  registry: Registry;
  flags: FlagsInstance;
  bus?: Bus | null;
  diag?: Diag | null;
  clock?: () => number;
  timeoutMs?: number;
}): GateInstance {
  const featureById = new Map(registry.features.map((f) => [f.id, f]));
  const metas = new Map<string, FeatureMeta>();
  const status = new Map<string, { state: FeatureRuntimeState; at: number; error: string }>();
  const counters = { gated: 0 };

  function initial(id: string): { state: FeatureRuntimeState; at: number; error: string } {
    return flags.isOn(id)
      ? { state: 'armed', at: clock(), error: '' }
      : { state: 'off', at: clock(), error: '' };
  }

  function ensure(id: string) {
    if (!status.has(id)) status.set(id, initial(id));
    return status.get(id)!;
  }

  function emitState(id: string, extra?: Record<string, unknown>) {
    const s = status.get(id);
    if (!s) return;
    bus?.emit(TOPICS.FEATURE_STATE, { id, state: s.state, error: s.error || '', ...extra });
  }

  function define(id: string, meta: FeatureMeta = {}): boolean | null {
    if (!featureById.has(id)) {
      diag?.warn(`SK.define: unknown feature ${id}`);
      return null;
    }
    metas.set(id, { ...(metas.get(id) || {}), ...meta });
    if (!status.has(id)) status.set(id, initial(id));
    return true;
  }

  function getMeta(id: string): FeatureMeta { return metas.get(id) || {}; }

  function gate<T>(id: string, fn: () => T): T | null {
    if (!flags.isOn(id)) {
      counters.gated += 1;
      if (status.has(id)) status.get(id)!.state = 'off';
      return null;
    }
    if (!status.has(id)) status.set(id, { state: 'armed', at: clock(), error: '' });
    try {
      const r = fn();
      if (r && typeof (r as any).then === 'function') (r as any).catch((e: unknown) => fail(id, e));
      return r;
    } catch (e) {
      fail(id, e);
      return null;
    }
  }

  function ready(id: string): boolean {
    if (!featureById.has(id) || !flags.isOn(id)) return false;
    status.set(id, { state: 'loaded', at: clock(), error: '' });
    emitState(id);
    return true;
  }

  function fail(id: string, err: unknown): string {
    const msg = err && typeof err === 'object' && 'message' in err ? String((err as Error).message) : String(err);
    const stack = err && typeof err === 'object' && 'stack' in err ? String((err as Error).stack) : undefined;
    status.set(id, { state: 'error', at: clock(), error: msg });
    diag?.error(msg, { feature: id, stack });
    emitState(id, { error: msg });
    return msg;
  }

  function tick(at = clock()): string[] {
    const hit: string[] = [];
    for (const f of registry.features) {
      if (f.load === 'lazy') continue;
      const s = ensure(f.id);
      if (s.state === 'armed' && at - s.at > timeoutMs) {
        s.state = 'timeout';
        s.at = at;
        hit.push(f.id);
        emitState(f.id);
      }
    }
    return hit;
  }

  function counts(pageId: string | null | undefined): PageGateCounts {
    const ids = pageId ? registry.features.filter((f) => f.pages.includes(pageId)).map((f) => f.id) : [];
    const out: PageGateCounts = { enabled: 0, loaded: 0, armed: 0, error: 0, timeout: 0, off: 0, total: ids.length, features: [] };
    for (const id of ids) {
      const on = flags.isOn(id);
      const st: FeatureRuntimeState = on ? (status.get(id)?.state || 'armed') : 'off';
      if (on) out.enabled += 1; else out.off += 1;
      if (st === 'loaded') out.loaded += 1;
      else if (st === 'armed') out.armed += 1;
      else if (st === 'error') out.error += 1;
      else if (st === 'timeout') out.timeout += 1;
      out.features.push({ id, on, state: st, error: status.get(id)?.error || '' });
    }
    return out;
  }

  function stateOf(id: string): FeatureRuntimeState { return status.get(id)?.state || 'off'; }

  function uiRoots(): string[] {
    const roots: string[] = [];
    for (const [id, m] of metas) {
      if (!flags.isOn(id) || stateOf(id) !== 'loaded') continue;
      if (Array.isArray(m.uiRoots)) roots.push(...m.uiRoots);
    }
    return [...new Set(roots)];
  }

  bus?.on(TOPICS.FEATURE_ENABLED, ({ id }: { id: string }) => {
    status.set(id, { state: 'armed', at: clock(), error: '' });
    const m = metas.get(id);
    if (m && typeof m.onEnable === 'function') { try { m.onEnable(); } catch (e) { fail(id, e); } }
    emitState(id);
  }, 'gate');

  bus?.on(TOPICS.FEATURE_DISABLED, ({ id }: { id: string }) => {
    status.set(id, { state: 'off', at: clock(), error: '' });
    const m = metas.get(id);
    if (m && typeof m.onDisable === 'function') {
      try { m.onDisable(); }
      catch (e: any) { diag?.warn(`onDisable ${id}: ${e?.message || e}`, { feature: id }); }
    }
    emitState(id);
  }, 'gate');

  return {
    STATES,
    define, getMeta, gate, ready, fail, tick, counts, stateOf, uiRoots,
    get gatedCount() { return counters.gated; },
    reset() { status.clear(); counters.gated = 0; },
  };
}
