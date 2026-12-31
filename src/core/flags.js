// SK.flags：功能点开关的唯一读写点。同步判定读内存缓存；写入 = 落盘 + localStorage 镜像 + 总线广播。
// 所有函数在 Node 可测（persist / mirror 由 platform 注入）。
import { MIRROR_KEY, VERSION } from './version.js';
import { TOPICS } from './bus.js';

export function createFlags({ registry, state, persist, mirror, bus, now = () => Date.now() }) {
  const featureById = new Map(registry.features.map((f) => [f.id, f]));
  const moduleIds = registry.modules.map((m) => m.id);
  const byModule = new Map(moduleIds.map((m) => [m, registry.features.filter((f) => f.module === m).map((f) => f.id)]));
  let cur = state;

  function writeMirror() {
    if (!mirror || typeof mirror.write !== 'function') return;
    try { mirror.write(MIRROR_KEY, { v: VERSION, at: now(), features: cur.features }); } catch (_) { /* 配额/禁用时忽略 */ }
  }

  function flush(meta) {
    cur.updatedAt = now();
    writeMirror();
    const p = typeof persist === 'function' ? persist(cur) : null;
    if (p && typeof p.catch === 'function') p.catch(() => {});
    bus?.emit(TOPICS.FLAGS_CHANGED, meta || {});
  }

  function isOn(id) {
    if (!featureById.has(id)) return false;
    const v = cur.features[id];
    return v === undefined ? featureById.get(id).default !== false : v !== false;
  }

  function set(id, value) {
    if (!featureById.has(id)) return false;
    const next = value !== false;
    if (isOn(id) === next) return false;
    const prev = isOn(id);
    cur.features[id] = next;
    const f = featureById.get(id);
    flush({ id, value: next, prev });
    bus?.emit(next ? TOPICS.FEATURE_ENABLED : TOPICS.FEATURE_DISABLED, { id, module: f.module });
    return true;
  }

  function toggle(id) { return set(id, !isOn(id)); }

  /** 批量写：只落盘一次、只广播一次 flags:changed（HUD/设置页据此重绘） */
  function setMany(ids, value) {
    const next = value !== false;
    const changed = [];
    for (const id of ids) {
      if (!featureById.has(id)) continue;
      if (isOn(id) === next) continue;
      cur.features[id] = next;
      changed.push(id);
      const f = featureById.get(id);
      bus?.emit(next ? TOPICS.FEATURE_ENABLED : TOPICS.FEATURE_DISABLED, { id, module: f.module });
    }
    if (changed.length) flush({ ids: changed, value: next });
    return changed;
  }

  function moduleOnes(m) { return byModule.get(m) || []; }

  /** 'on' 全开 | 'off' 全关 | 'partial' 部分（设置页显示三态） */
  function moduleState(m) {
    const ids = moduleOnes(m);
    if (!ids.length) return 'off';
    const on = ids.filter(isOn).length;
    return on === 0 ? 'off' : on === ids.length ? 'on' : 'partial';
  }

  /** 模块总开关：off/partial → 开（恢复 lastOn 快照或全开）；on → 关（先存快照） */
  function toggleModule(m) {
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

  function setModule(m, on) {
    const st = moduleState(m);
    if (on === undefined) return toggleModule(m);
    if (on) return st === 'on' ? 'on' : toggleModule(m);
    return st === 'off' ? 'off' : toggleModule(m);
  }

  function pageFeatures(pageId) { return registry.features.filter((f) => f.pages.includes(pageId)).map((f) => f.id); }

  function setPage(pageId, on) { return setMany(pageFeatures(pageId), on); }

  function opt(featureId, key, fallback) {
    const bag = cur.options[featureId];
    return bag && bag[key] !== undefined ? bag[key] : fallback;
  }

  function setOpt(featureId, key, value) {
    if (!featureById.has(featureId)) return false;
    if (!cur.options[featureId]) cur.options[featureId] = {};
    cur.options[featureId][key] = value;
    flush({ id: featureId, option: key, value });
    return true;
  }

  function getUi(key) { return cur.ui ? cur.ui[key] : undefined; }

  function setUi(patch) {
    cur.ui = { ...cur.ui, ...patch };
    flush({ ui: patch });
  }

  /** 外部（另一个标签页 / 后台广播）推来的状态：整体替换并通知 */
  function adopt(next) {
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
    has: (id) => featureById.has(id),
  };
}