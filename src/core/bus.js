// 跨模块事件总线：全仓唯一通信通道（禁止 window 上散落自定义事件）
// on(topic, fn, ns) 返回取消函数；ns 用于整组解绑（页面卸载、模块卸载）。

/** 主题表定稿（不随版本改名） */
export const TOPICS = Object.freeze({
  PAGE_READY: 'page:ready',
  FEATURE_ENABLED: 'feature:enabled',
  FEATURE_DISABLED: 'feature:disabled',
  FEATURE_STATE: 'feature:state',
  FLAGS_CHANGED: 'flags:changed',
  LAZY_REQUEST: 'lazy:request',
  DATA_GAMES: 'data:games',
  DATA_WISHLIST: 'data:wishlist',
  THEME_CHANGED: 'theme:changed',
  LANG_CHANGED: 'lang:changed',
});

export function createBus({ onError } = {}) {
  /** @type {Map<string, Set<{fn: Function, ns: string}>>} */
  const map = new Map();

  function on(topic, fn, ns = '') {
    if (typeof topic !== 'string' || typeof fn !== 'function') {
      throw new TypeError('bus.on(topic, fn, ns?): topic must be string, fn must be function');
    }
    let set = map.get(topic);
    if (!set) { set = new Set(); map.set(topic, set); }
    const entry = { fn, ns };
    set.add(entry);
    return () => { set.delete(entry); if (!set.size) map.delete(topic); };
  }

  function once(topic, fn, ns = '') {
    let off = null;
    off = on(topic, (payload) => { off(); fn(payload); }, ns);
    return off;
  }

  function emit(topic, payload) {
    const set = map.get(topic);
    if (!set || !set.size) return 0;
    let n = 0;
    for (const entry of [...set]) {
      try { entry.fn(payload, topic); n += 1; } catch (err) { onError?.(err, topic); }
    }
    return n;
  }

  /** 整组解绑：clear('hud') 或 clear() 清空全部 */
  function clear(ns) {
    if (ns === undefined) { map.clear(); return; }
    for (const [topic, set] of [...map]) {
      for (const entry of [...set]) if (entry.ns === ns) set.delete(entry);
      if (!set.size) map.delete(topic);
    }
  }

  function listenerCount(topic) {
    return topic ? (map.get(topic)?.size || 0) : [...map.values()].reduce((a, s) => a + s.size, 0);
  }

  return { on, once, emit, clear, listenerCount };
}