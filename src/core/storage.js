// sk.v2 状态模型 + 持久化 + 旧版迁移（纯逻辑；chrome.storage 由 src/platform/storage.js 注入）
import { SCHEMA, STORAGE_KEY, LEGACY_STATE_KEY, DEFAULT_UI } from './version.js';

export const LEGACY_VERSION = '2.12.0';

/** 旧 ext 脚本 id → 新注册表功能点的归属（false 即关闭） */
export function resolveLegacyKey(key, registry) {
  const ids = registry.features.map((f) => f.id);
  if (key === 'library') return ids.filter((id) => id.startsWith('sglv.'));
  if (key === 'license' || key === 'spending' || key === 'refund') return ids.filter((id) => id.startsWith(key + '.'));
  const mod = registry.modules.find((m) => m.id === key);
  return mod ? ids.filter((id) => registry.features.find((f) => f.id === id).module === mod.id) : [];
}

/** 默认状态：features 按 registry.default 填满 100 项 */
export function defaultState(registry, now = Date.now()) {
  const features = {};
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

function uniq(arr) { return [...new Set(arr)]; }

/** 任何来源的 state 进来都过一遍：补齐、去脏、限定类型 */
export function normalizeState(raw, registry, now = Date.now()) {
  const base = defaultState(registry, now);
  if (!raw || typeof raw !== 'object') return base;
  const known = new Set(registry.features.map((f) => f.id));
  const features = { ...base.features };
  if (raw.features && typeof raw.features === 'object') {
    for (const [id, v] of Object.entries(raw.features)) if (known.has(id)) features[id] = v !== false;
  }
  const ui = { ...base.ui };
  if (raw.ui && typeof raw.ui === 'object') {
    if (Array.isArray(raw.ui.collapsed)) ui.collapsed = uniq(raw.ui.collapsed.filter((x) => typeof x === 'string'));
    if (typeof raw.ui.theme === 'string') ui.theme = raw.ui.theme;
    if (typeof raw.ui.hud === 'boolean') ui.hud = raw.ui.hud;
    if (typeof raw.ui.lang === 'string') ui.lang = raw.ui.lang;
  }
  const lastOn = {};
  if (raw.lastOn && typeof raw.lastOn === 'object') {
    for (const [m, list] of Object.entries(raw.lastOn)) {
      if (Array.isArray(list)) lastOn[m] = list.filter((id) => known.has(id));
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

/** sf_script_state → sk.v2（只在 sk.v2 不存在时跑一次） */
export function migrateLegacy(legacy, registry, now = Date.now()) {
  const state = defaultState(registry, now);
  const unknown = [];
  const changed = [];
  if (!legacy || typeof legacy !== 'object') return { state, unknown, changed };
  for (const [key, value] of Object.entries(legacy)) {
    const ids = resolveLegacyKey(key, registry);
    const off = value === false || value === 'false' || value === 0;
    if (!ids.length) { if (!(key in registry)) unknown.push(key); continue; }
    if (off) for (const id of ids) { if (state.features[id] !== false) { state.features[id] = false; changed.push(id); } }
  }
  state.migratedFrom = LEGACY_VERSION;
  return { state, unknown, changed };
}

/** 内存适配器（单测用）；chrome 实现在 src/platform/storage.js */
export function memoryAdapter(initial = {}) {
  const data = { ...initial };
  return {
    async get(key) { return data[key] === undefined ? undefined : JSON.parse(JSON.stringify(data[key])); },
    async set(key, val) { data[key] = JSON.parse(JSON.stringify(val)); },
    _data: data,
  };
}

/** 存储门面：load() 负责「读 → 迁移 → 落盘」，save() 写回 */
export function createStore({ adapter, registry, clock = () => Date.now() }) {
  let migrated = null;

  async function load() {
    const raw = await adapter.get(STORAGE_KEY);
    if (raw && typeof raw === 'object' && raw.schema === SCHEMA) {
      return normalizeState(raw, registry, clock());
    }
    // sk.v2 不存在（或旧 schema）：尝试旧键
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

  async function save(state) {
    const next = { ...state, updatedAt: clock() };
    await adapter.set(STORAGE_KEY, next);
    return next;
  }

  return { load, save, get migrated() { return migrated; } };
}