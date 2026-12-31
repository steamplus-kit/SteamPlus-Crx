// Incremental dynamic content-script registration planner and executor.
import {
  CHAINS,
  SHARED_CHAINS,
  createFlags,
  planRegistrations,
  urlMatches,
  type ChainSpec,
  type Registry,
  type SharedChainSpec,
  type StorageAdapter,
  type StoredState,
} from '@steamplus/core';
import type { ScriptingAdapter } from '../platform/scripting.ts';

export const REG_PREFIX = 'sk-page-';
export const DYN_PREFIX = 'sk-dyn-';
export const CORE_FILES = ['content-scripts/boot.js'];
export const moduleFiles = (id: string) => CHAINS.filter((c) => c.module === id).flatMap((c) => c.js);

export function buildPlan(
  registry: Registry,
  state: StoredState,
  opts: { coreJs?: string[]; moduleJs?: (id: string) => string | string[]; runAt?: string } = {},
) {
  const flags = createFlags({ registry, state });
  const plan = planRegistrations(registry, flags, { coreJs: opts.coreJs || CORE_FILES, moduleJs: opts.moduleJs || moduleFiles });
  return plan.map((p) => ({
    id: REG_PREFIX + p.page,
    matches: p.patterns,
    js: p.js,
    runAt: opts.runAt || 'document_start',
    world: 'ISOLATED',
    persistAcrossSessions: true,
    page: p.page,
    modules: p.modules,
  }));
}

export function isChainEnabled(chain: Pick<ChainSpec, 'features'>, featuresMap?: Record<string, boolean> | null): boolean {
  const fm = featuresMap || {};
  return (chain.features || []).some((fid) => fm[fid] !== false);
}

export interface DynamicScriptSpec {
  id: string;
  matches: string[];
  excludeMatches?: string[];
  js: string[];
  runAt: 'document_start' | 'document_idle';
  world: 'ISOLATED' | 'MAIN';
  persistAcrossSessions: boolean;
  allFrames?: boolean;
}

export function planChainRegistrations(
  chains: ChainSpec[] = CHAINS,
  sharedChains: SharedChainSpec[] = SHARED_CHAINS,
  featuresMap: Record<string, boolean> = {},
): DynamicScriptSpec[] {
  const out: DynamicScriptSpec[] = [];
  const enabledKeys = new Set(chains.filter((c) => isChainEnabled(c, featuresMap)).map((c) => c.key));

  for (const sh of sharedChains || []) {
    const activeChains = chains.filter((c) => (sh.chains || []).includes(c.key) && enabledKeys.has(c.key));
    if (!activeChains.length) continue;
    const matches: string[] = [];
    for (const c of activeChains) {
      for (const m of c.matches || []) if (!matches.includes(m)) matches.push(m);
    }
    if (!matches.length) continue;
    out.push({
      id: sh.regId,
      matches,
      js: sh.files.slice(),
      runAt: sh.runAt || 'document_start',
      world: 'ISOLATED',
      persistAcrossSessions: true,
    });
  }

  for (const c of chains) {
    if (!enabledKeys.has(c.key) || !c.matches || !c.matches.length) continue;
    const reg: DynamicScriptSpec = {
      id: c.regId,
      matches: c.matches.slice(),
      js: c.js.slice(),
      runAt: c.runAt || 'document_idle',
      world: c.world || 'ISOLATED',
      persistAcrossSessions: true,
    };
    if (c.excludeMatches && c.excludeMatches.length) reg.excludeMatches = c.excludeMatches.slice();
    out.push(reg);
  }
  return out;
}

export function regSignature(r: Partial<DynamicScriptSpec>): string {
  return [
    r.id,
    r.runAt || 'document_idle',
    r.world || 'ISOLATED',
    (r.matches || []).slice().sort().join(','),
    (r.excludeMatches || []).slice().sort().join(','),
    (r.js || []).join(','),
    r.allFrames ? 1 : 0,
  ].join('|');
}

export function planIncrementalSync(existing: Partial<DynamicScriptSpec>[] = [], want: DynamicScriptSpec[] = []) {
  const existingMap = new Map(existing.map((r) => [r.id!, r]));
  const wantIds = new Set(want.map((r) => r.id));
  const unregisterIds: string[] = [];
  const registerItems: DynamicScriptSpec[] = [];
  for (const r of existing) {
    if (!r.id) continue;
    const target = want.find((w) => w.id === r.id);
    if (!wantIds.has(r.id) || !target || regSignature(r) !== regSignature(target)) unregisterIds.push(r.id);
  }
  for (const w of want) {
    const old = existingMap.get(w.id);
    if (!old || regSignature(old) !== regSignature(w)) registerItems.push(w);
  }
  return { unregisterIds, registerItems };
}

async function loadFeatureMap(adapter?: StorageAdapter | null): Promise<Record<string, boolean>> {
  if (!adapter) return {};
  try {
    const raw = await adapter.get('sk.v2');
    return (raw && raw.features) || {};
  } catch (_) { return {}; }
}

let inflight: Promise<any> | null = null;

export function syncChainRegistrations({
  adapter,
  scripting,
  chains = CHAINS,
  sharedChains = SHARED_CHAINS,
  featuresMap,
}: {
  adapter?: StorageAdapter | null;
  scripting?: ScriptingAdapter | null;
  chains?: ChainSpec[];
  sharedChains?: SharedChainSpec[];
  featuresMap?: Record<string, boolean>;
} = {}) {
  const run = async () => {
    if (!scripting || !scripting.hasRegister) return { ok: false, reason: 'registerContentScripts unavailable' };
    const fm = featuresMap || await loadFeatureMap(adapter);
    const want = planChainRegistrations(chains, sharedChains, fm);
    const existingAll = await scripting.list();
    const existing = (existingAll || []).filter((r: any) => r.id && String(r.id).startsWith(DYN_PREFIX));
    const { unregisterIds, registerItems } = planIncrementalSync(existing, want);
    if (unregisterIds.length) await scripting.unregister(unregisterIds);
    if (registerItems.length) {
      // Register each item or batch; if upstream chain files are absent in standalone dev, skip missing-file errors gracefully.
      const r = await scripting.register(registerItems);
      if (!r.ok) {
        let registered = want.length - registerItems.length;
        for (const item of registerItems) {
          const single = await scripting.register([item]);
          if (single.ok) registered += 1;
        }
        return { ok: registered > 0, reason: r.reason, registered };
      }
    }
    return { ok: true, registered: want.length, changed: unregisterIds.length + registerItems.length };
  };
  if (inflight) return inflight.then(run, run);
  inflight = run().finally(() => { inflight = null; });
  return inflight;
}

export function computeTabChainTargets(
  url: string,
  featuresMap: Record<string, boolean> = {},
  chains: ChainSpec[] = CHAINS,
  sharedChains: SharedChainSpec[] = SHARED_CHAINS,
) {
  const matched = chains.filter((c) => isChainEnabled(c, featuresMap) && urlMatches(url, c.matches, c.excludeMatches));
  const targetKeys = new Set(matched.map((c) => c.key));
  const sharedFiles: string[] = [];
  for (const sh of sharedChains || []) {
    const need = (sh.chains || []).some((k) => targetKeys.has(k));
    if (need) {
      for (const f of sh.files || []) if (!sharedFiles.includes(f)) sharedFiles.push(f);
    }
  }
  return { chains: matched, chainKeys: [...targetKeys], sharedFiles };
}
