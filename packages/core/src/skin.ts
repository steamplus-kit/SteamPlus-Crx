// Domain token and theme applicator (doc is injected so core never touches DOM globals directly).
import { TOPICS, type Bus } from './bus.ts';
import type { Diag } from './diag.ts';

const EXT_STYLE_ID = 'sk-theme-ext';
const TOKEN_OK = /^--sk-(accent(-soft|-strong)?|surface[-\w]*|border[-\w]*|row-h|bg[-\w]*|text[-\w]*)$/;

export function createSkin({ doc, bus, diag }: { doc?: any; bus?: Bus | null; diag?: Diag | null } = {}) {
  let observer: MutationObserver | null = null;
  const roots = new Set<string>();
  const extTokens = new Map<string, Record<string, string>>();
  let domain = '';
  let theme = 'dark';

  function html() { return doc && doc.documentElement ? doc.documentElement : null; }

  function applyDomain(next?: string): string {
    domain = next || '';
    const el = html();
    if (el && el.dataset) { if (domain) el.dataset.skDomain = domain; else delete el.dataset.skDomain; }
    return domain;
  }

  function applyTheme(next?: string): string {
    theme = next === 'light' ? 'light' : 'dark';
    const el = html();
    if (el) {
      if (el.dataset) el.dataset.skTheme = theme;
      el.setAttribute('data-sglv-theme', theme);
      el.setAttribute('data-theme', theme);
    }
    bus?.emit(TOPICS.THEME_CHANGED, { theme, domain });
    return theme;
  }

  function applyLang(lang?: string) {
    const el = html();
    if (el) el.setAttribute('data-sk-lang', lang || 'zh-CN');
  }

  function markRoots(): number {
    if (!doc || typeof doc.querySelectorAll !== 'function') return 0;
    let n = 0;
    for (const sel of roots) {
      let list: any;
      try { list = doc.querySelectorAll(sel); } catch (_) { diag?.warn(`skin: bad selector ${sel}`); roots.delete(sel); continue; }
      for (const el of list) { if (el.getAttribute('data-sk-root') !== '1') { el.setAttribute('data-sk-root', '1'); n += 1; } }
    }
    return n;
  }

  function observe(selectors: string[] = []) {
    for (const s of selectors) if (s) roots.add(s);
    markRoots();
    if (observer || !doc || !doc.documentElement || typeof MutationObserver === 'undefined') return;
    observer = new MutationObserver((muts) => {
      let dirty = false;
      for (const m of muts) if (m.addedNodes && m.addedNodes.length) { dirty = true; break; }
      if (dirty) markRoots();
    });
    try { observer.observe(doc.documentElement, { childList: true, subtree: true }); } catch (_) { /* non-DOM stub */ }
  }

  function stop() { if (observer) { observer.disconnect(); observer = null; } }

  function registerDomainTokens(domainId: string, tokens: Record<string, string | number> = {}): number {
    if (!domainId) throw new TypeError('SK.theme.register: domain required');
    const ok: Record<string, string> = {};
    for (const [k, v] of Object.entries(tokens)) {
      if (TOKEN_OK.test(k)) ok[k] = String(v); else diag?.warn(`SK.theme.register: token ${k} not allowed`);
    }
    extTokens.set(domainId, { ...(extTokens.get(domainId) || {}), ...ok });
    return flushExtStyle();
  }

  function flushExtStyle(): number {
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
