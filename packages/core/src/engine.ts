// Core SK engine assembler wiring registry, storage, flags, gate, i18n, skin, data, and HUD.
import { VERSION } from './version.ts';
import { createBus, TOPICS } from './bus.ts';
import { createDiag } from './diag.ts';
import { createI18n, resolveLang } from './i18n.ts';
import { createPages } from './pages.ts';
import { createFlags, type FlagsInstance } from './flags.ts';
import { createGate, type FeatureMeta, type GateInstance } from './gate.ts';
import { createData } from './data.ts';
import { createLazy } from './lazy.ts';
import { createSkin } from './skin.ts';
import { createHud } from './hud.ts';
import { createStore, normalizeState } from './storage.ts';
import type { MirrorAdapter, PageRule, PublicPageView, Registry, StorageAdapter, StoredState } from './types.ts';

export interface EngineOptions {
  registry: Registry;
  locales?: Record<string, Record<string, string>>;
  adapter: StorageAdapter;
  mirror?: MirrorAdapter | null;
  doc?: any;
  url?: string;
  navLang?: string;
  onOpenSettings?: () => void;
  onReloadPage?: () => void;
  getPendingIds?: () => string[];
  echoDiag?: boolean;
  timers?: any;
  getScopeIds?: () => string[];
}

export function createEngine({
  registry,
  locales = {},
  adapter,
  mirror,
  doc,
  url = '',
  navLang = 'zh-CN',
  onOpenSettings,
  onReloadPage,
  getPendingIds,
  echoDiag = false,
  timers = globalThis,
  getScopeIds,
}: EngineOptions) {
  const diag = createDiag({ echo: echoDiag });
  const bus = createBus({ onError: (err, topic) => diag.error(`bus ${topic}: ${err?.message || err}`, { stack: err?.stack }) });
  const i18n = createI18n({ locales, defaultLang: 'zh-CN', onMissing: (key) => diag.warn(`i18n missing key ${key}`) });
  const pages = createPages(registry);
  const store = createStore({ adapter, registry });
  const skin = createSkin({ doc, bus, diag });
  const data = createData({ bus, diag });
  const lazyRef: { cur: ReturnType<typeof createLazy> | null } = { cur: null };

  let SK: any = null;
  let flags: FlagsInstance | null = null;
  let gate: GateInstance | null = null;
  let hud: ReturnType<typeof createHud> | null = null;
  let page: PublicPageView | null = null;
  let state: StoredState | null = null;
  let mountedHud = false;

  function applyLangState() {
    if (!state) return i18n.lang;
    const next = resolveLang(state.ui.lang, navLang, i18n.available);
    if (i18n.setLang(next)) { skin.applyLang(i18n.lang); bus.emit(TOPICS.LANG_CHANGED, { lang: i18n.lang }); }
    return i18n.lang;
  }

  function syncState(raw: unknown) {
    if (!raw || typeof raw !== 'object' || !flags) return;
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

    page = pages.match(url);
    if (page) skin.applyDomain(page.domain);
    applyLangState();
    skin.applyTheme(state.ui.theme);

    const gateFn = Object.assign(
      <T>(id: string, fn: () => T) => gate!.gate(id, fn),
      {
        define: gate.define,
        ready: gate.ready,
        fail: gate.fail,
        tick: gate.tick,
        counts: gate.counts,
        stateOf: gate.stateOf,
        uiRoots: gate.uiRoots,
        getMeta: gate.getMeta,
        reset: gate.reset,
      },
    );

    const moduleMetas = new Map<string, Record<string, unknown>>();
    const packs = new Map<string, Record<string, unknown>>();

    SK = {
      version: VERSION,
      registry,
      bus,
      diag,
      i18n,
      t: i18n.t,
      pages,
      flags,
      data,
      page,
      skin,
      lazy: lazyRef.cur,
      theme: {
        register: skin.registerDomainTokens,
        applyDomain: skin.applyDomain,
        applyTheme: skin.applyTheme,
        observe: skin.observe,
        skin,
      },
      gate: gateFn,
      define: (id: string, meta?: FeatureMeta) => gate!.define(id, meta),
      ready: (id: string) => gate!.ready(id),
      fail: (id: string, err: unknown) => gate!.fail(id, err),
      module: (id: string, meta: { uiRoots?: string[]; [k: string]: unknown } = {}) => {
        if (!registry.modules.some((m) => m.id === id)) { diag.warn(`SK.module: unknown module ${id}`); return null; }
        moduleMetas.set(id, { ...(moduleMetas.get(id) || {}), ...meta });
        if (Array.isArray(meta.uiRoots) && meta.uiRoots.length) skin.observe(meta.uiRoots);
        return moduleMetas.get(id);
      },
      modules: moduleMetas,
      packs,
      registerPage: (rule: Partial<PageRule> & { id: string }, opts?: { pack?: string }) => pages.add(rule, opts),
      pack: (id: string, packMeta: Record<string, unknown> = {}) => {
        if (!id) throw new TypeError('SK.pack(id, meta): id required');
        packs.set(id, { id, ...packMeta });
        return {
          id,
          define: SK.define,
          page: (rule: Partial<PageRule> & { id: string }) =>
            pages.add({ ...rule, id: String(rule.id || '').includes(':') ? rule.id : `${id}:${rule.id}` }, { pack: id }),
          theme: skin.registerDomainTokens,
        };
      },
      setLang: (pref: string) => { flags!.setUi({ lang: pref }); return applyLangState(); },
      setTheme: (theme: string) => { flags!.setUi({ theme }); return skin.applyTheme(theme); },
      syncState,
      hud: {
        mount: () => {
          if (!doc || mountedHud || !hud) return false;
          if (flags!.getUi('hud') === false) return false;
          mountedHud = hud.mount();
          return mountedHud;
        },
        refresh: () => hud && hud.refresh(),
        destroy: () => { hud && hud.destroy(); mountedHud = false; },
        get mounted() { return mountedHud; },
      },
      attachGlobal: (target: any = globalThis) => { target.__SK__ = SK; return SK; },
    };

    hud = createHud({
      doc,
      registry,
      flags,
      gate,
      t: i18n.t,
      bus,
      timers,
      getScopeIds,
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
