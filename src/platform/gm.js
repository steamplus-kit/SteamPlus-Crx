// GM_* 兼容垫片挂载点：旧上游脚本（gm-shim / gm-prime）仍读 GM_getValue 等全局。
// 2.20 起统一把值落在 localStorage 的 "sk.gm.<module>.<key>" 命名空间，避免各脚本各写各的。

const NS = 'sk.gm.';

export function createGm(win = globalThis) {
  const ls = win.localStorage;
  const info = {
    scriptName: 'SteamPlus CRX',
    scriptVersion: typeof win.__SK_VERSION__ === 'string' ? win.__SK_VERSION__ : '',
    namespace: 'steamkit',
  };

  function full(module, key) { return `${NS}${module}.${key}`; }

  function read(module, key, fallback) {
    if (!ls) return fallback;
    try { const s = ls.getItem(full(module, key)); return s === null ? fallback : JSON.parse(s); } catch (_) { return fallback; }
  }
  function write(module, key, value) {
    if (!ls) return;
    try { ls.setItem(full(module, key), JSON.stringify(value)); } catch (_) { /* ignore */ }
  }
  function del(module, key) { if (ls) try { ls.removeItem(full(module, key)); } catch (_) { /* ignore */ } }

  /** 挂载 window.GM_*（模块级作用域用 GM.__module(name) 取绑定后的四件套） */
  function install(target = win) {
    const api = {
      GM_info: info,
      GM_getValue: (k, d) => read('global', k, d),
      GM_setValue: (k, v) => write('global', k, v),
      GM_deleteValue: (k) => del('global', k),
      GM_listValues: () => (ls ? Object.keys(ls).filter((k) => k.startsWith(NS)).map((k) => k.slice(NS.length)) : []),
      GM_addStyle: (css) => {
        if (!target.document || !target.document.head) return null;
        const s = target.document.createElement('style');
        s.textContent = css;
        target.document.head.appendChild(s);
        return s;
      },
      __module: (name) => ({
        GM_getValue: (k, d) => read(name, k, d),
        GM_setValue: (k, v) => write(name, k, v),
        GM_deleteValue: (k) => del(name, k),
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