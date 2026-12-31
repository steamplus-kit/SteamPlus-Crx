// Chrome extension storage adapter and localStorage synchronous mirror.
// Only this platform layer touches chrome.* directly.
import type { MirrorAdapter, StorageAdapter } from '@steamplus/core';

export function chromeAdapter(api: any = (globalThis as any).chrome): StorageAdapter {
  const area = api && api.storage && api.storage.local;
  if (!area) {
    const mem: Record<string, any> = {};
    return {
      available: false,
      async get(key: string) { return mem[key] === undefined ? undefined : JSON.parse(JSON.stringify(mem[key])); },
      async set(key: string, val: any) { mem[key] = JSON.parse(JSON.stringify(val)); },
      async remove(key: string) { delete mem[key]; },
    };
  }
  const call = (method: string, ...args: any[]) => Promise.resolve().then(() => area[method](...args));
  return {
    available: true,
    async get(key: string) { const o = await call('get', key); return o ? o[key] : undefined; },
    async set(key: string, val: any) { try { await call('set', { [key]: val }); } catch (_) { /* ignore quota errors */ } },
    async remove(key: string) { try { await call('remove', key); } catch (_) { /* ignore */ } },
  };
}

export function onStorageChanged(api: any, key: string, fn: (newValue: any, oldValue: any) => void): () => void {
  const ev = api && api.storage && api.storage.onChanged;
  if (!ev || typeof ev.addListener !== 'function') return () => {};
  const handler = (changes: Record<string, { newValue?: any; oldValue?: any }>, areaName: string) => {
    if (areaName !== 'local' || !changes || !changes[key]) return;
    fn(changes[key].newValue, changes[key].oldValue);
  };
  ev.addListener(handler);
  return () => ev.removeListener(handler);
}

export function subscribeStorageKey(
  key: string,
  fn: (newValue: any, oldValue: any) => void,
  api: any = (globalThis as any).chrome,
): () => void {
  return onStorageChanged(api, key, fn);
}

export function localMirror(win: any = globalThis): MirrorAdapter {
  const ls = win && win.localStorage;
  return {
    write(key: string, val: unknown) {
      if (!ls) return;
      try { ls.setItem(key, JSON.stringify(val)); } catch (_) { /* ignore */ }
    },
    read(key: string, fallback: any = null) {
      if (!ls) return fallback;
      try { const s = ls.getItem(key); return s ? JSON.parse(s) : fallback; } catch (_) { return fallback; }
    },
  };
}
