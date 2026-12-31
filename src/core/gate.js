// SK.gate：功能点运行期门控与就绪上报。HUD 的「已加载 M」只认 SK.ready()。
// 状态机：off → armed(开启待加载) → loaded | error | timeout
import { TOPICS } from './bus.js';

export const STATES = Object.freeze(['off', 'armed', 'loaded', 'error', 'timeout']);

export function createGate({ registry, flags, bus, diag, clock = () => Date.now(), timeoutMs = 30000 }) {
  const featureById = new Map(registry.features.map((f) => [f.id, f]));
  const metas = new Map();
  const status = new Map();
  const counters = { gated: 0 };

  function initial(id) {
    return flags.isOn(id) ? { state: 'armed', at: clock(), error: '' } : { state: 'off', at: clock(), error: '' };
  }

  function ensure(id) {
    if (!status.has(id)) status.set(id, initial(id));
    return status.get(id);
  }

  function emitState(id, extra) {
    const s = status.get(id);
    bus?.emit(TOPICS.FEATURE_STATE, { id, state: s.state, error: s.error || '', ...extra });
  }

  function define(id, meta = {}) {
    if (!featureById.has(id)) {
      diag?.warn(`SK.define: unknown feature ${id}`);
      return null;
    }
    metas.set(id, { ...(metas.get(id) || {}), ...meta });
    if (!status.has(id)) status.set(id, initial(id));
    return true;
  }

  function getMeta(id) { return metas.get(id) || {}; }

  /** 开启则执行 fn 并返回结果；关闭则记 gated、返回 null。异常只伤自己。 */
  function gate(id, fn) {
    if (!flags.isOn(id)) {
      counters.gated += 1;
      if (status.has(id)) status.get(id).state = 'off';
      return null;
    }
    if (!status.has(id)) status.set(id, { state: 'armed', at: clock(), error: '' });
    try {
      const r = fn();
      if (r && typeof r.then === 'function') r.catch((e) => fail(id, e));
      return r;
    } catch (e) {
      fail(id, e);
      return null;
    }
  }

  function ready(id) {
    if (!featureById.has(id)) return false;
    if (!flags.isOn(id)) return false;
    status.set(id, { state: 'loaded', at: clock(), error: '' });
    emitState(id);
    return true;
  }

  function fail(id, err) {
    const msg = err && err.message ? err.message : String(err);
    status.set(id, { state: 'error', at: clock(), error: msg });
    diag?.error(msg, { feature: id, stack: err && err.stack });
    emitState(id, { error: msg });
    return msg;
  }

  /**
   * 超时兜底：开启但 30s 内未 ready 的非 lazy 功能点标 timeout（HUD 标黄，不阻断）。
   * 由 HUD 定时器周期调用；不依赖真实定时器，便于单测。
   */
  function tick(at = clock()) {
    const hit = [];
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

  /** 某页面计数：enabled 来自 flags，loaded/armed/error/timeout 来自状态机 */
  function counts(pageId) {
    const ids = registry.features.filter((f) => f.pages.includes(pageId)).map((f) => f.id);
    const out = { enabled: 0, loaded: 0, armed: 0, error: 0, timeout: 0, off: 0, total: ids.length, features: [] };
    for (const id of ids) {
      const on = flags.isOn(id);
      const st = on ? (status.get(id)?.state || 'armed') : 'off';
      if (on) out.enabled += 1; else out.off += 1;
      if (st === 'loaded') out.loaded += 1;
      else if (st === 'armed') out.armed += 1;
      else if (st === 'error') out.error += 1;
      else if (st === 'timeout') out.timeout += 1;
      out.features.push({ id, on, state: st, error: status.get(id)?.error || '' });
    }
    return out;
  }

  function stateOf(id) { return status.get(id)?.state || 'off'; }

  function uiRoots() {
    const roots = [];
    for (const [id, m] of metas) {
      if (!flags.isOn(id) || stateOf(id) !== 'loaded') continue;
      if (Array.isArray(m.uiRoots)) roots.push(...m.uiRoots);
    }
    return [...new Set(roots)];
  }

  // 运行期切换：开 → 待命并回调 onEnable；关 → 清理 onDisable
  bus?.on(TOPICS.FEATURE_ENABLED, ({ id }) => {
    status.set(id, { state: 'armed', at: clock(), error: '' });
    const m = metas.get(id);
    if (m && typeof m.onEnable === 'function') { try { m.onEnable(); } catch (e) { fail(id, e); } }
    emitState(id);
  }, 'gate');
  bus?.on(TOPICS.FEATURE_DISABLED, ({ id }) => {
    status.set(id, { state: 'off', at: clock(), error: '' });
    const m = metas.get(id);
    if (m && typeof m.onDisable === 'function') { try { m.onDisable(); } catch (e) { diag?.warn(`onDisable ${id}: ${e.message}`, { feature: id }); } }
    emitState(id);
  }, 'gate');

  return {
    STATES,
    define, getMeta, gate, ready, fail, tick, counts, stateOf, uiRoots,
    get gatedCount() { return counters.gated; },
    reset() { status.clear(); counters.gated = 0; },
  };
}