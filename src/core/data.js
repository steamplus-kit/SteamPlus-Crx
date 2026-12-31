// SK.data：跨脚本统一数据层（预留入口，2.20 只接入 ai.bridge 与 tagfilter；缺 provider 时各脚本回落自抓）
// provider 形如 { name, version, ready?: Promise, subscribe(fn) → off }；register 返回带 set() 的句柄。
import { TOPICS } from './bus.js';

const TOPIC_BY_NAME = { games: TOPICS.DATA_GAMES, wishlist: TOPICS.DATA_WISHLIST };

export function createData({ bus, diag } = {}) {
  const providers = new Map();

  function register(name, provider = {}) {
    if (!name || typeof name !== 'string') throw new TypeError('SK.data.register(name, provider): name required');
    if (providers.has(name)) throw new Error(`SK.data.register: provider "${name}" already registered`);
    const topic = provider.topic || TOPIC_BY_NAME[name] || `data:${name}`;
    const subs = new Set();
    let value = provider.value !== undefined ? provider.value : null;
    const rec = {
      name,
      version: provider.version || '1.0.0',
      ready: provider.ready || Promise.resolve(),
      topic,
      get value() { return value; },
      get() { return value; },
      subscribe(fn) {
        if (typeof fn !== 'function') throw new TypeError('SK.data.subscribe(fn): fn required');
        subs.add(fn);
        if (value !== null) { try { fn(value, { name, topic, replay: true }); } catch (e) { diag?.warn(`data.subscribe ${name}: ${e.message}`); } }
        return () => subs.delete(fn);
      },
      set(next) {
        value = next;
        bus?.emit(topic, next);
        for (const fn of [...subs]) {
          try { fn(next, { name, topic }); } catch (e) { diag?.warn(`data.listener ${name}: ${e.message}`); }
        }
        return next;
      },
    };
    providers.set(name, rec);
    // 允许 provider 自己推新值：provider.set?.(v) 或 provider.subscribe 内回调
    if (typeof provider.push === 'function') {
      provider.push((v) => rec.set(v));
    }
    return rec;
  }

  function get(name) { return providers.get(name) || null; }
  function has(name) { return providers.has(name); }
  function names() { return [...providers.keys()]; }

  async function wait(name) {
    const p = providers.get(name);
    if (!p) return null;
    try { await p.ready; } catch (e) { diag?.warn(`data.ready ${name}: ${e.message}`); }
    return p;
  }

  return { register, get, has, names, wait };
}