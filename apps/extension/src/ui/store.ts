import {
  MIRROR_KEY,
  REGISTRY,
  STORAGE_KEY,
  TOPICS,
  VERSION,
  createBus,
  createDiag,
  createFlags,
  createGate,
  createI18n,
  createPages,
  createStore,
  defaultState,
  normalizeState,
  pendingIdsOf,
  resolveLang,
  type FeatureRuntimeState,
  type FlagsInstance,
  type GateLike,
  type ModuleSwitchState,
  type PublicPageView,
  type Registry,
} from '@steamplus/core';
import { LOCALES } from '@steamplus/core/i18n/locales-data.ts';
import { createContext, createSignal, onSettled } from 'solid-js';
import { createRuntime, type RuntimeAdapter } from '../platform/runtime.ts';
import { chromeAdapter, localMirror, subscribeStorageKey } from '../platform/storage.ts';
import { createTabs, type TabsAdapter } from '../platform/tabs.ts';

export interface ScopeStats {
  enabled: number;
  loaded: number;
  scopeIds: string[];
  loadedIds: string[];
  pending: number;
  pendingIds: string[];
}

export interface ExtensionApp {
  readonly VERSION: string;
  readonly registry: Registry;
  readonly runtime: RuntimeAdapter;
  readonly tabs: TabsAdapter;
  readonly flags: FlagsInstance;
  readonly gate: GateLike;
  ready(): boolean;
  rev(): number;
  lang(): string;
  theme(): 'dark' | 'light';
  activePage(): PublicPageView | null;
  scopeStats(): ScopeStats | null;
  pendingIds(): string[];
  collapsedIds(): string[];
  t(key: string, vars?: Record<string, unknown>): string;
  isFeatureOn(id: string): boolean;
  moduleState(moduleId: string): ModuleSwitchState;
  featureState(id: string): FeatureRuntimeState;
  isCollapsed(moduleId: string): boolean;
  setFeature(id: string, on: boolean): void;
  toggleFeature(id: string): void;
  setModule(moduleId: string, on: boolean): void;
  toggleModule(moduleId: string): void;
  setMany(ids: readonly string[], on: boolean): void;
  setPageAll(pageId: string | null, on: boolean): void;
  setAll(on: boolean): void;
  toggleCollapse(moduleId: string): void;
  setLang(next: 'zh-CN' | 'en-US'): void;
  toggleLang(): void;
  setTheme(next: 'dark' | 'light'): void;
  toggleTheme(): void;
  refreshTabStats(): Promise<boolean>;
  reloadBusinessTab(): Promise<boolean>;
  openSettings(): void;
  openHelp(): void;
  openAbout(): void;
  diagDump(): Record<string, unknown>;
}

export const ExtensionContext = createContext<ExtensionApp>();

function applyDocThemeAndLang(theme: 'dark' | 'light', lang: string) {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.theme = theme;
  document.documentElement.lang = lang;
}

export function createExtensionApp({ needUrl = true }: { needUrl?: boolean } = {}): ExtensionApp {
  const registry = REGISTRY;
  const runtime = createRuntime();
  const tabs = createTabs();
  const diag = createDiag();
  const bus = createBus({ onError: (e) => diag.error(`ui bus: ${e?.message || e}`) });
  const navLang = runtime.getUILanguage() || (typeof navigator !== 'undefined' ? navigator.language : 'zh-CN');
  const i18n = createI18n({
    locales: LOCALES,
    defaultLang: 'zh-CN',
    lang: resolveLang('auto', navLang, Object.keys(LOCALES)),
  });
  const pages = createPages(registry);
  const adapter = chromeAdapter();
  const store = createStore({ adapter, registry });
  const mirror = localMirror(globalThis);

  const initialMirror = mirror.read?.(MIRROR_KEY, null);
  const initialState = normalizeState(
    initialMirror && initialMirror.features ? { features: initialMirror.features } : defaultState(registry),
    registry,
  );
  const flags = createFlags({
    registry,
    state: initialState,
    persist: (s) => store.save(s),
    mirror,
    bus,
  });
  const innerGate = createGate({ registry, flags, bus, diag });

  const [ready, setReady] = createSignal(false, { ownedWrite: true });
  const [rev, setRev] = createSignal(0, { ownedWrite: true });
  const [lang, setLangSig] = createSignal(i18n.lang, { ownedWrite: true });
  const [theme, setThemeSig] = createSignal<'dark' | 'light'>('dark', { ownedWrite: true });
  const [activePage, setActivePage] = createSignal<PublicPageView | null>(null, { ownedWrite: true });
  const [scopeStats, setScopeStats] = createSignal<ScopeStats | null>(null, { ownedWrite: true });
  const [pendingList, setPendingList] = createSignal<string[]>([], { ownedWrite: true });
  const [collapsedList, setCollapsedList] = createSignal<string[]>([], { ownedWrite: true });

  let remoteLoaded: Set<string> | null = null;
  let bootFlags: Record<string, boolean> | null = null;
  let remotePending = new Set<string>();
  let lastReportedPending: string[] = [];
  let pendingSyncTimer: ReturnType<typeof setTimeout> | null = null;
  let statsTimer: ReturnType<typeof setTimeout> | null = null;
  let lastBusinessTabId: number | null = null;
  let lastGoodTabId: number | null = null;

  const bump = () => setRev((n) => n + 1);

  const gate: GateLike = {
    stateOf(id: string): FeatureRuntimeState {
      if (remotePending.has(id)) return 'pending';
      if (!flags.isOn(id)) return 'off';
      if (remoteLoaded) return remoteLoaded.has(id) ? 'loaded' : 'armed';
      const st = innerGate.stateOf(id);
      return st === 'off' ? 'armed' : st;
    },
  };

  function rememberPage(p: PublicPageView | null) {
    try { if (p && p.id) globalThis.sessionStorage?.setItem('sk.lastBizPage', p.id); } catch (_) {}
  }

  function restorePage(): PublicPageView | null {
    try {
      const sid = globalThis.sessionStorage?.getItem('sk.lastBizPage');
      const r = sid ? pages.byId(sid) : null;
      return r ? { id: r.id, domain: r.domain, patterns: r.patterns || [], fallback: Boolean(r.fallback), builtin: Boolean(r.builtin) } : null;
    } catch (_) { return null; }
  }

  function currentScopeIds(curPage: PublicPageView | null, curStats: ScopeStats | null): string[] {
    const set = new Set<string>();
    if (curStats && Array.isArray(curStats.scopeIds)) {
      for (const id of curStats.scopeIds) set.add(id);
    }
    if (curPage) {
      for (const f of registry.features) if (f.pages.includes(curPage.id)) set.add(f.id);
    }
    return [...set];
  }

  function recomputePending(curPage: PublicPageView | null, curStats: ScopeStats | null): ScopeStats | null {
    const scope = currentScopeIds(curPage, curStats);
    if (bootFlags && typeof bootFlags === 'object') {
      remotePending = new Set(pendingIdsOf(scope, (id) => flags.isOn(id), bootFlags));
    } else {
      remotePending = new Set(
        lastReportedPending.filter((id) => scope.includes(id) || Boolean(curStats?.scopeIds?.includes(id))),
      );
    }
    const nextPending = [...remotePending];
    setPendingList(nextPending);
    if (!curStats) return null;
    const pSet = new Set(nextPending);
    const nextStats: ScopeStats = {
      ...curStats,
      pending: nextPending.length,
      pendingIds: nextPending,
      loaded: Array.isArray(curStats.loadedIds)
        ? curStats.loadedIds.filter((id) => !pSet.has(id)).length
        : curStats.loaded,
    };
    setScopeStats(nextStats);
    return nextStats;
  }

  function scheduleStatsRefresh(delay = 280) {
    if (statsTimer) clearTimeout(statsTimer);
    statsTimer = setTimeout(() => { statsTimer = null; void refreshTabStats(); }, delay);
  }

  function schedulePendingSync(ms = 250) {
    if (pendingSyncTimer) clearTimeout(pendingSyncTimer);
    pendingSyncTimer = setTimeout(() => { pendingSyncTimer = null; void refreshTabStats(); }, ms);
  }

  function applyCount(c: any, curPage: PublicPageView | null): boolean {
    if (!c || !Array.isArray(c.loadedIds)) return false;
    remoteLoaded = new Set(c.loadedIds);
    if (c.bootFlags && typeof c.bootFlags === 'object') bootFlags = c.bootFlags;
    if (Array.isArray(c.pendingIds)) lastReportedPending = c.pendingIds.slice();
    const ids: string[] = Array.isArray(c.scopeIds) ? c.scopeIds : c.loadedIds.slice();
    const rawStats: ScopeStats = {
      enabled: typeof c.enabled === 'number' ? c.enabled : c.loadedIds.length,
      loaded: typeof c.loaded === 'number' ? c.loaded : c.loadedIds.length,
      scopeIds: ids,
      loadedIds: c.loadedIds.slice(),
      pending: 0,
      pendingIds: [],
    };
    if (!bootFlags && Array.isArray(c.pendingIds)) remotePending = new Set(c.pendingIds);
    recomputePending(curPage, rawStats);
    bump();
    return true;
  }

  const withTimeout = <T,>(p: Promise<T>, ms: number): Promise<T | null> =>
    Promise.race([Promise.resolve(p).catch(() => null), new Promise<null>((r) => setTimeout(() => r(null), ms))]);

  async function refreshTabStats(): Promise<boolean> {
    const extPrefix = runtime.getURL('');
    const tab = await tabs.queryActive();
    const tabUrl = (tab && tab.url) || '';
    const isExtSelf = Boolean(tab && extPrefix && tabUrl.startsWith(extPrefix));
    let curPage = activePage();

    if (needUrl && tabUrl && /^https?:/i.test(tabUrl) && !isExtSelf) {
      curPage = pages.match(tabUrl);
      setActivePage(curPage);
      rememberPage(curPage);
    } else if (!curPage && isExtSelf) {
      curPage = restorePage();
      if (curPage) setActivePage(curPage);
    }

    let queryId = tab && tab.id && !isExtSelf && /^https?:/i.test(tabUrl)
      ? tab.id
      : (lastBusinessTabId || lastGoodTabId);
    if (queryId) lastBusinessTabId = queryId;

    const cached = await runtime.sendMessage<{ ok?: boolean; count?: any; tabId?: number }>({
      type: 'SK_GET_CACHED_COUNT',
      tabId: queryId || 0,
    });
    if (cached && cached.count) {
      if (!curPage && isExtSelf && cached.count.url) {
        curPage = pages.match(cached.count.url);
        setActivePage(curPage);
        rememberPage(curPage);
      }
      if (applyCount(cached.count, curPage)) {
        queryId = cached.tabId || cached.count.tabId || queryId;
        if (queryId) { lastGoodTabId = queryId; lastBusinessTabId = queryId; }
      }
    }

    if (queryId) {
      const res = await withTimeout(tabs.sendToTab<any>(queryId, { type: 'SK_QUERY_TAB_STATS' }), 1200);
      if (res && res.ok && Array.isArray(res.loadedIds)) {
        applyCount(res, curPage);
        lastGoodTabId = queryId;
        lastBusinessTabId = queryId;
      }
    }
    bump();
    return Boolean(remoteLoaded);
  }

  function syncSignalsFromFlags() {
    const resolvedLang = resolveLang(flags.getUi('lang'), navLang, i18n.available);
    i18n.setLang(resolvedLang);
    const resolvedTheme: 'dark' | 'light' = flags.getUi('theme') === 'light' ? 'light' : 'dark';
    setLangSig(i18n.lang);
    setThemeSig(resolvedTheme);
    setCollapsedList((flags.getUi('collapsed') || []).slice());
    applyDocThemeAndLang(resolvedTheme, i18n.lang);
    recomputePending(activePage(), scopeStats());
    bump();
  }

  const offBus = bus.on(
    TOPICS.FLAGS_CHANGED,
    () => {
      syncSignalsFromFlags();
      schedulePendingSync(250);
    },
    'ui',
  );

  onSettled(() => {
    const offs: (() => void)[] = [offBus];

    offs.push(
      subscribeStorageKey(STORAGE_KEY, (next) => {
        if (!next || typeof next !== 'object') return;
        flags.adopt(normalizeState(next, registry));
        syncSignalsFromFlags();
        schedulePendingSync(250);
      }),
    );

    offs.push(tabs.onActivated(() => scheduleStatsRefresh(80)));
    offs.push(
      tabs.onUpdated((_tabId, change) => {
        if (change && (change.url || change.status === 'complete')) scheduleStatsRefresh(260);
      }),
    );

    void (async () => {
      const loadedState = await store.load();
      flags.adopt(loadedState);
      syncSignalsFromFlags();

      if (needUrl) {
        const activeUrl = await tabs.activeUrl();
        const extPrefix = runtime.getURL('');
        let matched = pages.match(activeUrl);
        if (!matched && extPrefix && activeUrl.startsWith(extPrefix)) {
          matched = restorePage();
          if (!matched) {
            const c0 = await runtime.sendMessage<{ count?: { url?: string } }>({ type: 'SK_GET_CACHED_COUNT', tabId: 0 });
            if (c0?.count?.url) matched = pages.match(c0.count.url);
          }
        }
        setActivePage(matched);
        rememberPage(matched);
      }

      setReady(true);
      await refreshTabStats();
    })();

    return () => {
      if (pendingSyncTimer) clearTimeout(pendingSyncTimer);
      if (statsTimer) clearTimeout(statsTimer);
      for (const off of offs) off();
    };
  });

  return {
    VERSION,
    registry,
    runtime,
    tabs,
    flags,
    gate,
    ready,
    rev,
    lang,
    theme,
    activePage,
    scopeStats,
    pendingIds: pendingList,
    collapsedIds: collapsedList,
    t(key: string, vars?: Record<string, unknown>) {
      lang();
      return i18n.t(key, vars);
    },
    isFeatureOn(id: string) {
      rev();
      return flags.isOn(id);
    },
    moduleState(moduleId: string) {
      rev();
      return flags.moduleState(moduleId);
    },
    featureState(id: string) {
      rev();
      return gate.stateOf(id);
    },
    isCollapsed(moduleId: string) {
      return collapsedList().includes(moduleId);
    },
    setFeature(id: string, on: boolean) {
      flags.set(id, on);
      scheduleStatsRefresh(450);
    },
    toggleFeature(id: string) {
      flags.toggle(id);
      scheduleStatsRefresh(450);
    },
    setModule(moduleId: string, on: boolean) {
      const ids = registry.features.filter((f) => f.module === moduleId).map((f) => f.id);
      flags.setMany(ids, on);
      scheduleStatsRefresh(450);
    },
    toggleModule(moduleId: string) {
      flags.toggleModule(moduleId);
      scheduleStatsRefresh(450);
    },
    setMany(ids: readonly string[], on: boolean) {
      flags.setMany(ids, on);
      scheduleStatsRefresh(450);
    },
    setPageAll(pageId: string | null, on: boolean) {
      if (pageId) flags.setPage(pageId, on);
      else flags.setMany(registry.features.map((f) => f.id), on);
      scheduleStatsRefresh(600);
    },
    setAll(on: boolean) {
      flags.setMany(registry.features.map((f) => f.id), on);
      scheduleStatsRefresh(600);
    },
    toggleCollapse(moduleId: string) {
      const cur = new Set(flags.getUi('collapsed') || []);
      if (cur.has(moduleId)) cur.delete(moduleId); else cur.add(moduleId);
      flags.setUi({ collapsed: [...cur] });
    },
    setLang(next: 'zh-CN' | 'en-US') {
      i18n.setLang(next);
      flags.setUi({ lang: next });
      syncSignalsFromFlags();
    },
    toggleLang() {
      const next = lang() === 'en-US' ? 'zh-CN' : 'en-US';
      i18n.setLang(next);
      flags.setUi({ lang: next });
      syncSignalsFromFlags();
    },
    setTheme(next: 'dark' | 'light') {
      flags.setUi({ theme: next });
      syncSignalsFromFlags();
    },
    toggleTheme() {
      const next = theme() === 'light' ? 'dark' : 'light';
      flags.setUi({ theme: next });
      syncSignalsFromFlags();
    },
    refreshTabStats,
    async reloadBusinessTab(): Promise<boolean> {
      const id = lastBusinessTabId || lastGoodTabId;
      if (!id) return false;
      const ok = await tabs.reloadTab(id);
      if (ok) {
        bootFlags = null;
        remotePending = new Set();
        setPendingList([]);
        const cur = scopeStats();
        if (cur) setScopeStats({ ...cur, pending: 0, pendingIds: [] });
        bump();
      }
      return ok;
    },
    openSettings() {
      if (!runtime.openOptionsPage()) {
        const url = runtime.getURL('settings.html');
        void tabs.openTab(url);
      }
    },
    openHelp() {
      const url = runtime.getURL('help.html');
      const w = typeof globalThis.open === 'function' ? globalThis.open(url, '_blank', 'noopener') : null;
      if (!w) void tabs.openTab(url);
    },
    openAbout() {
      const url = runtime.getURL('about.html');
      const w = typeof globalThis.open === 'function' ? globalThis.open(url, '_blank', 'noopener') : null;
      if (!w) void tabs.openTab(url);
    },
    diagDump() {
      return {
        ...diag.dump(),
        version: VERSION,
        page: activePage()?.id ?? null,
      };
    },
  };
}
