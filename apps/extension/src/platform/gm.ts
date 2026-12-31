// GM_* localStorage shim mounted for userscripts running without gm-shim.js.

const NS = 'sk.gm.';

export function createGm(win: any = globalThis) {
  const ls = win?.localStorage;
  const info = {
    scriptName: 'SteamPlus CRX',
    scriptVersion: typeof win?.__SK_VERSION__ === 'string' ? win.__SK_VERSION__ : '',
    namespace: 'steamkit',
  };

  function full(module: string, key: string) { return `${NS}${module}.${key}`; }

  function read<T = any>(module: string, key: string, fallback?: T): T | undefined {
    if (!ls) return fallback;
    try { const s = ls.getItem(full(module, key)); return s === null ? fallback : JSON.parse(s); }
    catch (_) { return fallback; }
  }

  function write(module: string, key: string, value: unknown) {
    if (!ls) return;
    try { ls.setItem(full(module, key), JSON.stringify(value)); } catch (_) { /* ignore */ }
  }

  function del(module: string, key: string) {
    if (!ls) return;
    try { ls.removeItem(full(module, key)); } catch (_) { /* ignore */ }
  }

  function install(target: any = win) {
    const api: Record<string, any> = {
      GM_info: info,
      GM_getValue: (k: string, d?: any) => read('global', k, d),
      GM_setValue: (k: string, v: unknown) => write('global', k, v),
      GM_deleteValue: (k: string) => del('global', k),
      GM_listValues: () => (ls ? Object.keys(ls).filter((k) => k.startsWith(NS)).map((k) => k.slice(NS.length)) : []),
      GM_addStyle: (css: string) => {
        if (!target.document || !target.document.head) return null;
        const s = target.document.createElement('style');
        s.textContent = css;
        target.document.head.appendChild(s);
        return s;
      },
      __module: (name: string) => ({
        GM_getValue: (k: string, d?: any) => read(name, k, d),
        GM_setValue: (k: string, v: unknown) => write(name, k, v),
        GM_deleteValue: (k: string) => del(name, k),
      }),
    };
    target.GM_info = info;
    for (const k of ['GM_getValue', 'GM_setValue', 'GM_deleteValue', 'GM_listValues', 'GM_addStyle']) {
      if (typeof target[k] !== 'function') target[k] = api[k];
    }
    return api;
  }

  return { read, write, del, install, info };
}
