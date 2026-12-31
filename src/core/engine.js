// SK 内核装配：把 core 各部件接成命名空间对象 SK，挂在 globalThis.__SK__。
// 浏览器入口（build 生成的 boot）传入 registry / locales / platform 适配器；Node 单测传桩即可。
import { VERSION } from './version.js';
import { createBus, TOPICS } from './bus.js';
import { createDiag } from './diag.js';
import { createI18n, resolveLang } from './i18n.js';
import { createPages } from './pages.js';
import { createFlags } from './flags.js';
import { createGate } from './gate.js';
import { createData } from './data.js';
import { createLazy } from './lazy.js';
import { createSkin } from './skin.js';
import { createHud } from './hud.js';
import { createStore, normalizeState } from './storage.js';

export function createEngine({ registry, locales = {}, adapter, mirror, doc, url = '', navLang = 'zh-CN', onOpenSettings, onReloadPage, getPendingIds, echoDiag = false, timers = globalThis, getScopeIds } = {}) {
  const diag = createDiag({ echo: echoDiag });
  const bus = createBus({ onError: (err, topic) => diag.error(`bus ${topic}: ${err.message}`, { stack: err.stack }) });
  const i18n = createI18n({ locales, defaultLang: 'zh-CN', onMissing: (key) => diag.warn(`i18n missing key ${key}`) });
  const pages = createPages(registry);
  const store = createStore({ adapter, registry });
  const skin = createSkin({ doc, bus, diag });
  const data = createData({ bus, diag });
  const lazyRef = { cur: null };

  let SK = null, flags = null, gate = null, hud = null, page = null, state = null, mountedHud = false;

  function applyLangState() {
    const next = resolveLang(state.ui.lang, navLang, i18n.available);
    if (i18n.setLang(next)) { skin.applyLang(i18n.lang); bus.emit(TOPICS.LANG_CHANGED, { lang: i18n.lang }); }
    return i18n.lang;
  }

  function syncState(raw) {
    if (!raw || typeof raw !== 'object') return;
    state = normalizeState(raw, registry);
    flags.adopt(state);
    applyLangState();
    if (skin.theme !== (state.ui.theme === 'light' ? 'light' : 'dark')) skin.applyTheme(state.ui.theme);
  }

  async function init() {
    state = await store.load();
    flags = createFlags({ registry, state, persist: (s) => store.save(s), mirror, bus });
    gate = createGate({ registry, flags, bus, diag });
    lazyRef.cur = createLazy({ bus, flags, diag });

    // 页面判定 + 域/主题落地（入口在 document_start 调用，越早越好）
    page = pages.match(url);
    if (page) skin.applyDomain(page.domain);
    applyLangState();
    skin.applyTheme(state.ui.theme);

    const gateFn = (id, fn) => gate.gate(id, fn);
    Object.assign(gateFn, {
      define: gate.define, ready: gate.ready, fail: gate.fail, tick: gate.tick, counts: gate.counts,
      stateOf: gate.stateOf, uiRoots: gate.uiRoots, getMeta: gate.getMeta, reset: gate.reset,
    });

    const moduleMetas = new Map();
    const packs = new Map();
    SK = {
      version: VERSION,
      registry, bus, diag, i18n, t: i18n.t, pages, flags, data, page, skin,
      lazy: lazyRef.cur,
      theme: {
        register: skin.registerDomainTokens,
        applyDomain: skin.applyDomain,
        applyTheme: skin.applyTheme,
        observe: skin.observe,
        skin,
      },
      gate: gateFn,
      define: (id, meta) => gate.define(id, meta),
      ready: (id) => gate.ready(id),
      fail: (id, err) => gate.fail(id, err),
      module: (id, meta = {}) => {
        if (!registry.modules.some((m) => m.id === id)) { diag.warn(`SK.module: unknown module ${id}`); return null; }
        moduleMetas.set(id, { ...(moduleMetas.get(id) || {}), ...meta });
        if (Array.isArray(meta.uiRoots) && meta.uiRoots.length) skin.observe(meta.uiRoots);
        return moduleMetas.get(id);
      },
      modules: moduleMetas,
      packs,
      registerPage: (rule, opts) => pages.add(rule, opts),
      pack: (id, packMeta = {}) => {
        if (!id) throw new TypeError('SK.pack(id, meta): id required');
        packs.set(id, { id, ...packMeta });
        return { id, define: SK.define, page: (rule) => pages.add({ ...rule, id: String(rule.id || '').includes(':') ? rule.id : `${id}:${rule.id}` }, { pack: id }), theme: skin.registerDomainTokens };
      },
      setLang: (pref) => { flags.setUi({ lang: pref }); return applyLangState(); },
      setTheme: (theme) => { flags.setUi({ theme }); return skin.applyTheme(theme); },
      syncState,
      hud: {
        mount: () => { if (!doc || mountedHud) return false; if (flags.getUi('hud') === false) return false; mountedHud = hud.mount(); return mountedHud; },
        refresh: () => hud && hud.refresh(),
        destroy: () => { hud && hud.destroy(); mountedHud = false; },
        get mounted() { return mountedHud; },
      },
      attachGlobal: (target = globalThis) => { target.__SK__ = SK; return SK; },
    };

    hud = createHud({
      doc, registry, flags, gate, t: i18n.t, bus, timers, getScopeIds,
      pageId: page ? page.id : null,
      onOpenSettings: typeof onOpenSettings === 'function' ? onOpenSettings : () => {},
      onReloadPage: typeof onReloadPage === 'function' ? onReloadPage : () => {},
      getPendingIds,
    });

    if (page) bus.emit(TOPICS.PAGE_READY, { page: page.id, domain: page.domain, url });
    return SK;
  }

  return {
    init,
    get SK() { return SK; },
    get flags() { return flags; },
    get gate() { return gate; },
    get bus() { return bus; },
    get page() { return page; },
    get store() { return store; },
    get dir() { return diag; },
    get skin() { return skin; },
  };
}