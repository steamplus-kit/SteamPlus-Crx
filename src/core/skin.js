// SK.theme / skin：域标记、主题同步、uiRoots 打标、扩展域 token 注入。
// 不直接引用全局 document / window —— 由 engine 注入 doc，Node 单测可传入桩对象。
import { TOPICS } from './bus.js';

const EXT_STYLE_ID = 'sk-theme-ext';
const TOKEN_OK = /^--sk-(accent(-soft|-strong)?|surface[-\w]*|border[-\w]*|row-h|bg[-\w]*|text[-\w]*)$/;

export function createSkin({ doc, bus, diag } = {}) {
  let observer = null;
  const roots = new Set();
  const extTokens = new Map();
  let domain = '';
  let theme = 'dark';

  function html() { return doc && doc.documentElement ? doc.documentElement : null; }

  function applyDomain(next) {
    domain = next || '';
    const el = html();
    if (el && el.dataset) { if (domain) el.dataset.skDomain = domain; else delete el.dataset.skDomain; }
    return domain;
  }

  function applyTheme(next) {
    theme = next === 'light' ? 'light' : 'dark';
    const el = html();
    if (el) {
      if (el.dataset) el.dataset.skTheme = theme;
      // SGLV / PTW 读 data-sglv-theme 与 data-theme，保持双向同步
      el.setAttribute('data-sglv-theme', theme);
      el.setAttribute('data-theme', theme);
    }
    bus?.emit(TOPICS.THEME_CHANGED, { theme, domain });
    return theme;
  }

  function applyLang(lang) {
    const el = html();
    if (el) el.setAttribute('data-sk-lang', lang || 'zh-CN');
  }

  function markRoots() {
    if (!doc || typeof doc.querySelectorAll !== 'function') return 0;
    let n = 0;
    for (const sel of roots) {
      let list;
      try { list = doc.querySelectorAll(sel); } catch (e) { diag?.warn(`skin: bad selector ${sel}`); roots.delete(sel); continue; }
      for (const el of list) { if (el.getAttribute('data-sk-root') !== '1') { el.setAttribute('data-sk-root', '1'); n += 1; } }
    }
    return n;
  }

  /** 启动监视：对已存在和后续插入的节点都打 data-sk-root */
  function observe(selectors = []) {
    for (const s of selectors) if (s) roots.add(s);
    markRoots();
    if (observer || !doc || !doc.documentElement || typeof MutationObserver === 'undefined') return;
    observer = new MutationObserver((muts) => {
      let dirty = false;
      for (const m of muts) if (m.addedNodes && m.addedNodes.length) { dirty = true; break; }
      if (dirty) markRoots();
    });
    try { observer.observe(doc.documentElement, { childList: true, subtree: true }); } catch (_) { /* 非 DOM 环境 */ }
  }

  function stop() { if (observer) { observer.disconnect(); observer = null; } }

  /** SK.theme.register(domain, tokens)：扩展包新增域时注册 token（仅允许 accent/surface/border/row-h 等） */
  function registerDomainTokens(domainId, tokens = {}) {
    if (!domainId) throw new TypeError('SK.theme.register: domain required');
    const ok = {};
    for (const [k, v] of Object.entries(tokens)) {
      if (TOKEN_OK.test(k)) ok[k] = String(v); else diag?.warn(`SK.theme.register: token ${k} not allowed`);
    }
    extTokens.set(domainId, { ...(extTokens.get(domainId) || {}), ...ok });
    return flushExtStyle();
  }

  function flushExtStyle() {
    if (!doc) return 0;
    let css = '';
    for (const [d, toks] of extTokens) {
      const decl = Object.entries(toks).map(([k, v]) => `${k}: ${v};`).join(' ');
      if (decl) css += `html[data-sk-domain="${d}"] { ${decl} }\n`;
    }
    if (!css) return 0;
    let el = doc.getElementById ? doc.getElementById(EXT_STYLE_ID) : null;
    if (!el && doc.createElement) {
      el = doc.createElement('style');
      el.id = EXT_STYLE_ID;
      (doc.head || doc.documentElement).appendChild(el);
    }
    if (el) el.textContent = css;
    return css.length;
  }

  return {
    applyDomain, applyTheme, applyLang, observe, stop, markRoots,
    registerDomainTokens,
    get domain() { return domain; },
    get theme() { return theme; },
    get roots() { return [...roots]; },
  };
}