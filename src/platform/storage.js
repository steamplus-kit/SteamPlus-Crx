// chrome.storage.local 适配（core/storage.js 的 adapter 实现）+ localStorage 同步镜像
// 唯一接触 chrome.storage 的地方；最低支持 Chrome/Edge 111，storage 方法按 Promise 形式调用。

export function chromeAdapter(api = globalThis.chrome) {
  const area = api && api.storage && api.storage.local;
  if (!area) {
    const mem = {};
    return {
      available: false,
      async get(key) { return mem[key] === undefined ? undefined : JSON.parse(JSON.stringify(mem[key])); },
      async set(key, val) { mem[key] = JSON.parse(JSON.stringify(val)); },
      async remove(key) { delete mem[key]; },
    };
  }
  const call = (method, ...args) => Promise.resolve().then(() => area[method](...args));
  return {
    available: true,
    async get(key) { const o = await call('get', key); return o ? o[key] : undefined; },
    async set(key, val) { try { await call('set', { [key]: val }); } catch (_) { /* 配额满时静默，内存态仍然生效 */ } },
    async remove(key) { try { await call('remove', key); } catch (_) { /* ignore */ } },
  };
}

/** chrome.storage.onChanged 订阅：回调 (newValue, oldValue)；返回取消函数 */
export function onStorageChanged(api, key, fn) {
  const ev = api && api.storage && api.storage.onChanged;
  if (!ev || typeof ev.addListener !== 'function') return () => {};
  const handler = (changes, areaName) => {
    if (areaName !== 'local' || !changes || !changes[key]) return;
    fn(changes[key].newValue, changes[key].oldValue);
  };
  ev.addListener(handler);
  return () => ev.removeListener(handler);
}

/** UI 层订阅 sk.v2 变更的入口（不在 ui/ 里直接触碰 chrome） */
export function subscribeStorageKey(key, fn, api = globalThis.chrome) {
  return onStorageChanged(api, key, fn);
}

/** localStorage 镜像：内容脚本同步读 SK.flags；写失败（隐私模式/配额）静默 */
export function localMirror(win = globalThis) {
  const ls = win && win.localStorage;
  return {
    write(key, val) { if (ls) ls.setItem(key, JSON.stringify(val)); },
    read(key, fallback = null) {
      if (!ls) return fallback;
      try { const s = ls.getItem(key); return s ? JSON.parse(s) : fallback; } catch (_) { return fallback; }
    },
  };
}