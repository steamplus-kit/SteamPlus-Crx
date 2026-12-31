// Feature flags controller: single read/write source for feature switches, module tri-state, and UI preferences.
import { MIRROR_KEY, VERSION } from './version.ts';
import { TOPICS, type Bus } from './bus.ts';
import type { MirrorAdapter, ModuleSwitchState, Registry, StoredState, UiState } from './types.ts';

export interface FlagsInstance {
  isOn(id: string): boolean;
  on(id: string): boolean;
  set(id: string, value: boolean): boolean;
  toggle(id: string): boolean;
  setMany(ids: readonly string[], value: boolean): string[];
  moduleState(moduleId: string): ModuleSwitchState;
  setModule(moduleId: string, on?: boolean): ModuleSwitchState;
  toggleModule(moduleId: string): ModuleSwitchState;
  moduleFeatures(moduleId: string): string[];
  pageFeatures(pageId: string): string[];
  setPage(pageId: string, on: boolean): string[];
  opt<T = any>(featureId: string, key: string, fallback?: T): T;
  setOpt(featureId: string, key: string, value: unknown): boolean;
  getUi<K extends keyof UiState = keyof UiState>(key: K): UiState[K];
  setUi(patch: Partial<UiState>): void;
  adopt(next: StoredState): void;
  has(id: string): boolean;
  readonly state: StoredState;
  readonly mirror: MirrorAdapter | null | undefined;
}

export function createFlags({
  registry,
  state,
  persist,
  mirror,
  bus,
  now = () => Date.now(),
}: {
  registry: Registry;
  state: StoredState;
  persist?: ((state: StoredState) => Promise<unknown> | unknown) | null;
  mirror?: MirrorAdapter | null;
  bus?: Bus | null;
  now?: () => number;
}): FlagsInstance {
  const featureById = new Map(registry.features.map((f) => [f.id, f]));
  const moduleIds = registry.modules.map((m) => m.id);
  const byModule = new Map(moduleIds.map((m) => [m, registry.features.filter((f) => f.module === m).map((f) => f.id)]));
  let cur = state;

  function writeMirror() {
    if (!mirror || typeof mirror.write !== 'function') return;
    try { mirror.write(MIRROR_KEY, { v: VERSION, at: now(), features: cur.features }); } catch (_) { /* ignore quota errors */ }
  }

  function flush(meta?: Record<string, unknown>) {
    cur.updatedAt = now();
    writeMirror();
    const p = typeof persist === 'function' ? persist(cur) : null;
    if (p && typeof (p as Promise<unknown>).catch === 'function') (p as Promise<unknown>).catch(() => {});
    bus?.emit(TOPICS.FLAGS_CHANGED, meta || {});
  }

  function isOn(id: string): boolean {
    const f = featureById.get(id);
    if (!f) return false;
    const v = cur.features[id];
    return v === undefined ? f.default !== false : v !== false;
  }

  function set(id: string, value: boolean): boolean {
    const f = featureById.get(id);
    if (!f) return false;
    const next = value !== false;
    if (isOn(id) === next) return false;
    const prev = isOn(id);
    cur.features[id] = next;
    flush({ id, value: next, prev });
    bus?.emit(next ? TOPICS.FEATURE_ENABLED : TOPICS.FEATURE_DISABLED, { id, module: f.module });
    return true;
  }

  function toggle(id: string): boolean { return set(id, !isOn(id)); }

  function setMany(ids: readonly string[], value: boolean): string[] {
    const next = value !== false;
    const changed: string[] = [];
    for (const id of ids) {
      const f = featureById.get(id);
      if (!f || isOn(id) === next) continue;
      cur.features[id] = next;
      changed.push(id);
      bus?.emit(next ? TOPICS.FEATURE_ENABLED : TOPICS.FEATURE_DISABLED, { id, module: f.module });
    }
    if (changed.length) flush({ ids: changed, value: next });
    return changed;
  }

  function moduleOnes(m: string): string[] { return byModule.get(m) || []; }

  function moduleState(m: string): ModuleSwitchState {
    const ids = moduleOnes(m);
    if (!ids.length) return 'off';
    const on = ids.filter(isOn).length;
    return on === 0 ? 'off' : on === ids.length ? 'on' : 'partial';
  }

  function toggleModule(m: string): ModuleSwitchState {
    const ids = moduleOnes(m);
    if (!ids.length) return 'off';
    const st = moduleState(m);
    if (st === 'on') {
      cur.lastOn[m] = ids.filter(isOn);
      setMany(ids, false);
      return 'off';
    }
    const snap = Array.isArray(cur.lastOn[m]) ? cur.lastOn[m].filter((id) => ids.includes(id)) : [];
    setMany(ids, true);
    if (snap.length && snap.length < ids.length) setMany(ids.filter((id) => !snap.includes(id)), false);
    cur.lastOn[m] = [];
    return moduleState(m);
  }

  function setModule(m: string, on?: boolean): ModuleSwitchState {
    const st = moduleState(m);
    if (on === undefined) return toggleModule(m);
    if (on) return st === 'on' ? 'on' : toggleModule(m);
    return st === 'off' ? 'off' : toggleModule(m);
  }

  function pageFeatures(pageId: string): string[] {
    return registry.features.filter((f) => f.pages.includes(pageId)).map((f) => f.id);
  }

  function setPage(pageId: string, on: boolean): string[] {
    return setMany(pageFeatures(pageId), on);
  }

  function opt<T = any>(featureId: string, key: string, fallback?: T): T {
    const bag = cur.options[featureId];
    return (bag && bag[key] !== undefined ? bag[key] : fallback) as T;
  }

  function setOpt(featureId: string, key: string, value: unknown): boolean {
    if (!featureById.has(featureId)) return false;
    if (!cur.options[featureId]) cur.options[featureId] = {};
    cur.options[featureId][key] = value;
    flush({ id: featureId, option: key, value });
    return true;
  }

  function getUi<K extends keyof UiState = keyof UiState>(key: K): UiState[K] {
    return cur.ui ? cur.ui[key] : (undefined as any);
  }

  function setUi(patch: Partial<UiState>) {
    cur.ui = { ...cur.ui, ...patch } as UiState;
    flush({ ui: patch });
  }

  function adopt(next: StoredState) {
    if (!next || typeof next !== 'object') return;
    cur = next;
    writeMirror();
    bus?.emit(TOPICS.FLAGS_CHANGED, { remote: true });
  }

  return {
    isOn, on: isOn, set, toggle, setMany,
    moduleState, setModule, toggleModule, moduleFeatures: moduleOnes,
    pageFeatures, setPage,
    opt, setOpt, getUi, setUi, adopt,
    get state() { return cur; },
    get mirror() { return mirror; },
    has: (id: string) => featureById.has(id),
  };
}
