// 扩展页面（popup / settings / about）共用引导：加载注册表 + 语言包 + sk.v2 + chrome 适配。
import '../core/registry.generated.js';
import { createBus, TOPICS } from '../core/bus.js';
import { createDiag } from '../core/diag.js';
import { createI18n, resolveLang } from '../core/i18n.js';
import { createFlags } from '../core/flags.js';
import { createGate } from '../core/gate.js';
import { createPages } from '../core/pages.js';
import { createStore, normalizeState } from '../core/storage.js';
import { chromeAdapter, localMirror, subscribeStorageKey } from '../platform/storage.js';
import { createTabs } from '../platform/tabs.js';
import { createRuntime } from '../platform/runtime.js';
import { STORAGE_KEY, MIRROR_KEY, VERSION } from '../core/version.js';
import { isReloadFeature, pendingIdsOf } from '../core/effect-policy.js';

async function loadLocales(runtime) {
  const base = runtime.getURL('i18n/');
  const [zh, en] = await Promise.all([
    fetch(`${base}zh-CN.json`).then((r) => r.json()).catch(() => ({})),
    fetch(`${base}en-US.json`).then((r) => r.json()).catch(() => ({})),
  ]);
  return { 'zh-CN': zh, 'en-US': en };
}

export async function bootUi({ needUrl = true } = {}) {
  const registry = globalThis.__SK_REGISTRY__;
  const runtime = createRuntime();
  const locales = await loadLocales(runtime);
  const diag = createDiag();
  const bus = createBus({ onError: (e) => diag.error(`ui bus: ${e.message}`) });
  const navLang = runtime.getUILanguage() || (typeof navigator !== 'undefined' ? navigator.language : 'zh-CN');
  const i18n = createI18n({ locales, defaultLang: 'zh-CN', lang: resolveLang('auto', navLang, Object.keys(locales)) });
  const pages = createPages(registry);
  const adapter = chromeAdapter();
  const store = createStore({ adapter, registry });
  const state = await store.load();
  const flags = createFlags({ registry, state, persist: (s) => store.save(s), mirror: localMirror(globalThis), bus });
  const innerGate = createGate({ registry, flags, bus, diag });

  // 当前标签页真实已加载功能点集合（来自内容脚本 SK_QUERY_TAB_STATS；null 表示页内未响应）
  let remoteLoaded = null;
  let activeTabId = null;
  // 热插拔「待刷新」追踪：bootFlags 是目标业务标签页本次启动的开关快照；
  // 本地每次开关变更都同步用 bootFlags 比对，无需等异步消息往返即可即时显示「待刷新」
  let bootFlags = null;
  let remotePending = new Set();
  let lastReportedPending = [];
  let pendingSyncTimer = null;
  let lastBusinessTabId = null;
  const gate = Object.create(innerGate);
  gate.stateOf = (id) => {
    if (remotePending.has(id)) return 'pending';
    if (!flags.isOn(id)) return 'off';
    if (remoteLoaded) return remoteLoaded.has(id) ? 'loaded' : 'armed';
    const st = innerGate.stateOf(id);
    return st === 'off' ? 'armed' : st;
  };

  i18n.setLang(resolveLang(state.ui.lang, navLang, i18n.available));
  const tabs = createTabs();
  const activeUrl = needUrl ? await tabs.activeUrl() : '';
  const extPrefix = runtime.getURL('');
  let page = pages.match(activeUrl);
  const rememberPage = (p) => { try { if (p && p.id) globalThis.sessionStorage.setItem('sk.lastBizPage', p.id); } catch (_) {} };
  const restorePage = () => {
    try { const sid = globalThis.sessionStorage.getItem('sk.lastBizPage'); const p = sid ? pages.byId(sid) : null; if (p) return p; } catch (_) {}
    return null;
  };
  if (!page && activeUrl.startsWith(extPrefix)) {
    page = restorePage();
    if (!page) {
      const c0 = await runtime.sendMessage({ type: 'SK_GET_CACHED_COUNT', tabId: 0 });
      if (c0 && c0.count && c0.count.url) page = pages.match(c0.count.url);
    }
  }
  rememberPage(page);

  const listeners = new Set();
  const notify = () => { for (const fn of [...listeners]) { try { fn(); } catch (e) { diag.error(`ui render: ${e.message}`); } } };
  const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
  bus.on(TOPICS.FLAGS_CHANGED, (meta) => {
    const before = [...remotePending].sort().join(',');
    recomputePending();
    const after = [...remotePending].sort().join(',');
    if (!meta || !meta.remote || before !== after) notify();
    schedulePendingSync(250);
  }, 'ui');
  bus.on(TOPICS.LANG_CHANGED, notify, 'ui');
  subscribeStorageKey(STORAGE_KEY, (next) => {
    if (!next || typeof next !== 'object') return;
    flags.adopt(normalizeState(next, registry));
    i18n.setLang(resolveLang(next.ui && next.ui.lang, navLang, i18n.available));
    recomputePending();
    notify();
    schedulePendingSync(250);
  });

  /** 向当前激活标签页查询真实「已加载」功能点集合（内容脚本未注入时回退最近已验证标签页/后台缓存） */
  let lastGoodTabId = null;
  let scopeStats = null; // 页内真实当前页计数 { enabled, loaded, scopeIds }

  function currentScopeIds() {
    const set = new Set();
    if (scopeStats && Array.isArray(scopeStats.scopeIds)) for (const id of scopeStats.scopeIds) set.add(id);
    if (page) for (const f of registry.features) if (f.pages.includes(page.id)) set.add(f.id);
    return [...set];
  }

  function recomputePending() {
    const scope = currentScopeIds();
    if (bootFlags && typeof bootFlags === 'object') {
      remotePending = new Set(pendingIdsOf(scope, (id) => flags.isOn(id), bootFlags));
    } else {
      // 本地尚无启动基线时，采信页内内核上报的 pendingIds 兜底（页内直接持有 bootMap 与实时 flags）
      remotePending = new Set(lastReportedPending.filter((id) => scope.includes(id) || (scopeStats && scopeStats.scopeIds && scopeStats.scopeIds.includes(id))));
    }
    if (scopeStats) {
      scopeStats.pending = remotePending.size;
      scopeStats.pendingIds = [...remotePending];
      if (Array.isArray(scopeStats.loadedIds)) {
        const pSet = new Set(scopeStats.pendingIds);
        scopeStats.loaded = scopeStats.loadedIds.filter((id) => !pSet.has(id)).length;
      }
    }
  }

  // 开关变更后 250ms 节流校准一次业务页启动快照/候选集（页内与后台均有去重与超时保护，不写存储、不会自激）
  function schedulePendingSync(ms = 250) {
    if (pendingSyncTimer) clearTimeout(pendingSyncTimer);
    pendingSyncTimer = setTimeout(() => { pendingSyncTimer = null; refreshTabStats().catch(() => {}); }, ms);
  }

  const sig = () => (remoteLoaded ? [...remoteLoaded].sort().join(',') : '__null__') + '|' + (scopeStats ? `${scopeStats.enabled}:${scopeStats.loaded}:${scopeStats.pending || 0}` : '') + '|' + (bootFlags ? Object.keys(bootFlags).sort().map((k) => (bootFlags[k] !== false ? '1' : '0')).join('') : '');
  const applyCount = (c) => {
    if (!c || !Array.isArray(c.loadedIds)) return false;
    remoteLoaded = new Set(c.loadedIds);
    if (c.bootFlags && typeof c.bootFlags === 'object') bootFlags = c.bootFlags;
    if (Array.isArray(c.pendingIds)) lastReportedPending = c.pendingIds.slice();
    const ids = Array.isArray(c.scopeIds) ? c.scopeIds : c.loadedIds.slice();
    scopeStats = {
      enabled: typeof c.enabled === 'number' ? c.enabled : c.loadedIds.length,
      loaded: typeof c.loaded === 'number' ? c.loaded : c.loadedIds.length,
      scopeIds: ids, loadedIds: c.loadedIds.slice(), loadedIdsCount: c.loadedIds.length,
      pending: 0, pendingIds: [],
    };
    // 页内显式上报的 pendingIds 若存在先采用（尤其当本地尚无 bootFlags 时），有 bootFlags 后由本地同步口径统一驱动
    if (!bootFlags && Array.isArray(c.pendingIds)) remotePending = new Set(c.pendingIds);
    recomputePending();
    return true;
  };
  const withTimeout = (p, ms) => Promise.race([Promise.resolve(p).catch(() => null), new Promise((r) => setTimeout(() => r(null), ms))]);

  async function refreshTabStats() {
    const prevKey = sig();
    const prevPageId = page ? page.id : '';
    const tab = await tabs.queryActive();
    const tabUrl = (tab && tab.url) || '';
    const isExtSelf = !!(tab && extPrefix && tabUrl.startsWith(extPrefix));
    activeTabId = tab && tab.id ? tab.id : null;

    // 当前页面识别：扩展自身或浏览器内部页保持原业务页；普通 http(s) 网页实时跟随并记入会话
    if (tabUrl && /^https?:/i.test(tabUrl) && !isExtSelf) {
      page = pages.match(tabUrl);
      rememberPage(page);
    } else if (!page && isExtSelf) {
      page = restorePage();
    }

    // 1) 选定要统计的业务标签页（若激活页是扩展页自身，沿用最近一次业务标签页；否则查询最近缓存）
    let queryId = tab && tab.id && !isExtSelf && /^https?:/i.test(tabUrl) ? tab.id : lastBusinessTabId || lastGoodTabId;
    if (queryId) lastBusinessTabId = queryId;

    // 2) 先读后台 HUD 汇报缓存（毫秒级、不受多监听器悬挂影响）
    const cached = await runtime.sendMessage({ type: 'SK_GET_CACHED_COUNT', tabId: queryId || 0 });
    if (cached && cached.count) {
      if (!page && isExtSelf && cached.count.url) { page = pages.match(cached.count.url); rememberPage(page); }
      if (applyCount(cached.count)) {
        queryId = cached.tabId || cached.count.tabId || queryId;
        if (queryId) { lastGoodTabId = queryId; lastBusinessTabId = queryId; }
      }
    }

    // 3) 再做一次带超时保护的页内直查校准（失败/超时不覆盖缓存结果，绝不把已加载数清零）
    if (queryId) {
      const res = await withTimeout(tabs.sendToTab(queryId, { type: 'SK_QUERY_TAB_STATS' }), 1200);
      if (res && res.ok && Array.isArray(res.loadedIds)) {
        applyCount(res);
        lastGoodTabId = queryId;
        lastBusinessTabId = queryId;
      }
    }
    if (prevKey !== sig() || (page ? page.id : '') !== prevPageId) notify();
    return !!remoteLoaded;
  }

  return {
    VERSION, registry, bus, diag, i18n, pages, store, flags, gate, tabs, runtime, get page() { return page; }, activeUrl, subscribe,
    get activeTabId() { return activeTabId; },
    get scopeStats() { return scopeStats; },
    get pendingIds() { return [...remotePending]; },
    get businessTabId() { return lastBusinessTabId || lastGoodTabId || null; },
    async reloadBusinessTab() {
      const id = lastBusinessTabId || lastGoodTabId;
      if (!id) return false;
      const ok = await tabs.reloadTab(id);
      if (ok) { bootFlags = null; remotePending = new Set(); if (scopeStats) { scopeStats.pending = 0; scopeStats.pendingIds = []; } notify(); }
      return ok;
    },
    refreshTabStats,
    t: (k, v) => i18n.t(k, v),
    setFeature: (id, v) => flags.set(id, v),
    toggleModule: (id) => flags.toggleModule(id),
    toggleCollapse(moduleId) {
      const cur = new Set(flags.getUi('collapsed') || []);
      if (cur.has(moduleId)) cur.delete(moduleId); else cur.add(moduleId);
      flags.setUi({ collapsed: [...cur] });
      return [...cur];
    },
    isCollapsed: (moduleId) => (flags.getUi('collapsed') || []).includes(moduleId),
    openSettings() { if (!runtime.openOptionsPage()) globalThis.location.href = 'settings.html'; },
    /** 打开扩展内帮助页（独立标签页，弹窗内调用时新开标签） */
    openHelp() {
      const url = runtime.getURL('help.html');
      const w = globalThis.open(url, '_blank', 'noopener');
      if (!w) globalThis.location.href = 'help.html';
      return !!w;
    },
    mirrorKey: MIRROR_KEY,
  };
}

export function fmtPageSub(t, page) {
  if (!page) return t('ui.popup.currentPage');
  return `${t('ui.popup.currentPage')} · ${t(`page.${page.id}.name`)}`;
}
