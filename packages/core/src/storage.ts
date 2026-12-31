// sk.v2 state model, persistence facade, and one-time legacy sf_script_state migration.
import { SCHEMA, STORAGE_KEY, LEGACY_STATE_KEY, DEFAULT_UI } from './version.ts';
import type { Registry, StorageAdapter, StoredState } from './types.ts';

export const LEGACY_VERSION = '2.12.0';

export function resolveLegacyKey(key: string, registry: Registry): string[] {
  const ids = registry.features.map((f) => f.id);
  if (key === 'library') return ids.filter((id) => id.startsWith('sglv.'));
  if (key === 'license' || key === 'spending' || key === 'refund') return ids.filter((id) => id.startsWith(key + '.'));
  const mod = registry.modules.find((m) => m.id === key);
  return mod ? ids.filter((id) => registry.features.find((f) => f.id === id)?.module === mod.id) : [];
}

export function defaultState(registry: Registry, now = Date.now()): StoredState {
  const features: Record<string, boolean> = {};
  for (const f of registry.features) features[f.id] = f.default !== false;
  return {
    schema: SCHEMA,
    version: registry.version,
    features,
    options: {},
    lastOn: {},
    ui: { ...DEFAULT_UI, collapsed: [] },
    migratedFrom: null,
    updatedAt: now,
  };
}

function uniq<T>(arr: T[]): T[] { return [...new Set(arr)]; }

export function normalizeState(raw: any, registry: Registry, now = Date.now()): StoredState {
  const base = defaultState(registry, now);
  if (!raw || typeof raw !== 'object') return base;
  const known = new Set(registry.features.map((f) => f.id));
  const features: Record<string, boolean> = { ...base.features };
  if (raw.features && typeof raw.features === 'object') {
    for (const [id, v] of Object.entries(raw.features)) if (known.has(id)) features[id] = v !== false;
  }
  const ui = { ...base.ui };
  if (raw.ui && typeof raw.ui === 'object') {
    if (Array.isArray(raw.ui.collapsed)) ui.collapsed = uniq(raw.ui.collapsed.filter((x: unknown): x is string => typeof x === 'string'));
    if (typeof raw.ui.theme === 'string') ui.theme = raw.ui.theme;
    if (typeof raw.ui.hud === 'boolean') ui.hud = raw.ui.hud;
    if (typeof raw.ui.lang === 'string') ui.lang = raw.ui.lang;
  }
  const lastOn: Record<string, string[]> = {};
  if (raw.lastOn && typeof raw.lastOn === 'object') {
    for (const [m, list] of Object.entries(raw.lastOn)) {
      if (Array.isArray(list)) lastOn[m] = list.filter((id): id is string => typeof id === 'string' && known.has(id));
    }
  }
  const options = raw.options && typeof raw.options === 'object' ? raw.options : {};
  return {
    schema: SCHEMA,
    version: registry.version,
    features,
    options,
    lastOn,
    ui,
    migratedFrom: typeof raw.migratedFrom === 'string' ? raw.migratedFrom : null,
    updatedAt: typeof raw.updatedAt === 'number' ? raw.updatedAt : now,
  };
}

export function migrateLegacy(legacy: any, registry: Registry, now = Date.now()) {
  const state = defaultState(registry, now);
  const unknown: string[] = [];
  const changed: string[] = [];
  if (!legacy || typeof legacy !== 'object') return { state, unknown, changed };
  for (const [key, value] of Object.entries(legacy)) {
    const ids = resolveLegacyKey(key, registry);
    const off = value === false || value === 'false' || value === 0;
    if (!ids.length) { if (!(key in registry)) unknown.push(key); continue; }
    if (off) {
      for (const id of ids) {
        if (state.features[id] !== false) { state.features[id] = false; changed.push(id); }
      }
    }
  }
  state.migratedFrom = LEGACY_VERSION;
  return { state, unknown, changed };
}

export function memoryAdapter(initial: Record<string, any> = {}): StorageAdapter & { _data: Record<string, any> } {
  const data: Record<string, any> = { ...initial };
  return {
    async get(key: string) { return data[key] === undefined ? undefined : JSON.parse(JSON.stringify(data[key])); },
    async set(key: string, val: any) { data[key] = JSON.parse(JSON.stringify(val)); },
    async remove(key: string) { delete data[key]; },
    _data: data,
  };
}

export interface StoreInstance {
  load(): Promise<StoredState>;
  save(state: StoredState): Promise<StoredState>;
  readonly migrated: { from: string; changed: string[]; unknown: string[] } | null;
}

export function createStore({
  adapter,
  registry,
  clock = () => Date.now(),
}: {
  adapter: StorageAdapter;
  registry: Registry;
  clock?: () => number;
}): StoreInstance {
  let migrated: { from: string; changed: string[]; unknown: string[] } | null = null;

  async function load(): Promise<StoredState> {
    const raw = await adapter.get(STORAGE_KEY);
    if (raw && typeof raw === 'object' && raw.schema === SCHEMA) {
      return normalizeState(raw, registry, clock());
    }
    const legacy = await adapter.get(LEGACY_STATE_KEY);
    if (legacy && typeof legacy === 'object') {
      const r = migrateLegacy(legacy, registry, clock());
      await adapter.set(STORAGE_KEY, r.state);
      migrated = { from: LEGACY_VERSION, changed: r.changed, unknown: r.unknown };
      return r.state;
    }
    const fresh = defaultState(registry, clock());
    await adapter.set(STORAGE_KEY, fresh);
    return fresh;
  }

  async function save(state: StoredState): Promise<StoredState> {
    const next = { ...state, updatedAt: clock() };
    await adapter.set(STORAGE_KEY, next);
    return next;
  }

  return { load, save, get migrated() { return migrated; } };
}
