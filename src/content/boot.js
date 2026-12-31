// 内容脚本入口（ESM 源；build/debug-pack.mjs 用零依赖打包器拼成 content/boot.js）
// 职责：
//  1. 挂载 SK 内核（含完整内联语言包）与只读状态 HUD（右下角胶囊，开关统一在设置中心）
//  2. 双轨热插拔：live 功能点即时 ready/补注入；reload 功能点与启动基线不一致时标 pending（不虚报 loaded）
//  3. FAB Dock 浮动入口编排（开关即时显隐 + 可见 FAB 紧凑重排）与页内「刷新后生效」提示卡
import '../core/registry.generated.js';
import { createEngine } from '../core/engine.js';
import { chromeAdapter, localMirror, subscribeStorageKey } from '../platform/storage.js';
import { createRuntime } from '../platform/runtime.js';
import { STORAGE_KEY, MSG } from '../core/version.js';
import { TOPICS } from '../core/bus.js';
import { LOCALES } from '../i18n/locales-data.js';
import { CHAINS, FEATURE_CHAIN } from '../background/chains.js';
import { urlMatches } from '../core/match-pattern.js';
import { isReloadFeature, pendingIdsOf } from '../core/effect-policy.js';
import { FAB_SPECS } from '../core/fab-specs.js';
import { createFabDock } from './fab-dock.js';
import { createReloadToast } from './reload-toast.js';

(function startBoot() {
  if (globalThis.__SK_BOOT_LOADED__) return;
  globalThis.__SK_BOOT_LOADED__ = true;

  const rt = createRuntime();
  const registry = globalThis.__SK_REGISTRY__;
  let SK = null;
  let lastSyncAsk = 0;
  let localBootMap = null;

  // 启动开关基线：优先用同源 window 上的 bridge 启动快照；若 bridge 在另一 JS world（MAIN），
  // 则回退到本内核 init 时从权威 chrome.storage.local 首次加载的状态深拷贝快照（页面刷新时随 IIFE 重建）。
  function getBootMap() {
    const w = globalThis.__SK_BOOT_FLAGS__;
    if (w && typeof w === 'object') return w;
    return localBootMap;
  }

  function scopeIdsForPage() {
    const href = globalThis.location.href;
    if (SK && SK.page) {
      // 只统计「链匹配当前 URL」的功能点进入当前页开启/已加载分母；跨页生效项保留开关但标待命
      const out = [];
      for (const f of registry.features) {
        if (!f.pages.includes(SK.page.id)) continue;
        const keys = FEATURE_CHAIN[f.id] || [];
        if (!keys.length) { out.push(f.id); continue; }
        const matched = keys.some((k) => CHAINS.some((c) => c.key === k && urlMatches(href, c.matches, c.excludeMatches)));
        if (matched) out.push(f.id);
      }
      if (out.length) return out;
      // 若当前页虽命中 pageRules 但该页无专属功能点、却命中了扩展业务链（如 tradeoffer 命中徽章增强链），回落到链作用域
    }
    const set = new Set();
    for (const c of CHAINS) {
      if (urlMatches(href, c.matches, c.excludeMatches)) {
        for (const fid of c.features) set.add(fid);
      }
    }
    return [...set];
  }

  function reloadRelevantIds() {
    const href = globalThis.location.href;
    const pid = SK && SK.page ? SK.page.id : null;
    return registry.features.filter((f) => {
      if (!isReloadFeature(f.id)) return false;
      if (pid && f.pages.includes(pid)) return true;
      const keys = FEATURE_CHAIN[f.id] || [];
      return keys.some((k) => CHAINS.some((c) => c.key === k && urlMatches(href, c.matches, c.excludeMatches)));
    }).map((f) => f.id);
  }

  function currentPendingIds() {
    const bootMap = getBootMap();
    return pendingIdsOf(reloadRelevantIds(), (id) => (SK ? SK.flags.isOn(id) : false), bootMap);
  }

  function injectedChainKeys() {
    const out = new Set();
    try { for (const k of Object.keys(globalThis.__SK_CHAINS__ || {})) out.add(k); } catch (_) {}
    try {
      const attr = document.documentElement && document.documentElement.getAttribute('data-sk-chains');
      if (attr) for (const k of attr.split(',')) if (k) out.add(k);
    } catch (_) {}
    return out;
  }

  function refreshGate() {
    if (!SK) return;
    const injected = injectedChainKeys();
    const scope = new Set(scopeIdsForPage());
    const pendingSet = new Set(currentPendingIds());
    const missing = [];
    for (const f of registry.features) {
      if (!scope.has(f.id) || !SK.flags.isOn(f.id)) continue;
      if (pendingSet.has(f.id)) continue; // 待刷新项不虚报 ready（live 项不受影响）
      const keys = FEATURE_CHAIN[f.id] || [];
      const chainLoaded = !keys.length || keys.some((k) => injected.has(k));
      if (chainLoaded) SK.gate.ready(f.id);
      else missing.push(f.id);
    }
    // 有开启但链尚未注入的功能点 → 节流通知后台补注入（自愈合）
    if (missing.length && Date.now() - lastSyncAsk > 1800) {
      lastSyncAsk = Date.now();
      rt.sendMessage({ type: MSG.FLAGS_SYNC });
    }
  }

  function getStats() {
    if (!SK) return { enabled: 0, loaded: 0, loadedIds: [], scopeIds: [], pending: 0, pendingIds: [], bootFlags: getBootMap() };
    const scopeIds = scopeIdsForPage();
    const pendingIds = currentPendingIds();
    const pSet = new Set(pendingIds);
    const loadedIds = [];
    let enabled = 0;
    for (const id of scopeIds) {
      if (!SK.flags.isOn(id)) continue;
      enabled += 1;
      if (!pSet.has(id) && SK.gate.stateOf(id) === 'loaded') loadedIds.push(id);
    }
    return { enabled, loaded: loadedIds.length, loadedIds, scopeIds, pending: pendingIds.length, pendingIds, bootFlags: getBootMap() };
  }

  (async () => {
    try {
      const engine = createEngine({
        registry,
        locales: LOCALES,
        adapter: chromeAdapter(),
        mirror: localMirror(globalThis),
        doc: document,
        url: location.href,
        navLang: rt.getUILanguage() || navigator.language || 'zh-CN',
        onOpenSettings: () => { if (!rt.openOptionsPage()) { try { rt.sendMessage({ type: 'SK_OPEN_SETTINGS' }); } catch (_) {} } },
        onReloadPage: () => { try { globalThis.location.reload(); } catch (_) {} },
        getPendingIds: () => currentPendingIds(),
        getScopeIds: () => scopeIdsForPage(),
      });
      SK = await engine.init();
      if (!localBootMap) localBootMap = Object.assign({}, (SK.flags && SK.flags.state && SK.flags.state.features) || {});
      SK.attachGlobal();
      refreshGate();

      // ---- 核心状态订阅与同步（必须先于一切外围 UI 注册，保证永不漏监听） ----
      let toastRef = null;
      function syncPendingUi() {
        if (!SK) return;
        const ids = currentPendingIds();
        if (toastRef) {
          try {
            toastRef.update(ids.map((id) => ({
              id, name: SK.t(`feature.${id}.name`), on: SK.flags.isOn(id),
            })));
          } catch (_) {}
        }
        try { SK.hud.refresh(); } catch (_) {}
      }

      // 其他标签页 / 设置页改了 sk.v2 → 本页即时同步 flags 内存态并刷新 HUD / Toast / Dock
      subscribeStorageKey(STORAGE_KEY, (next) => {
        if (SK && next) {
          try { SK.syncState(next); } catch (e) { try { console.warn('[SteamPlus] syncState failed', e); } catch (_) {} }
          refreshGate();
          syncPendingUi();
          report(true);
        }
      });

      // 桥或链标记变化 → 重新评估 ready 状态并刷新 HUD
      const onLocalChange = () => {
        if (!SK) return;
        setTimeout(() => {
          if (!SK) return;
          refreshGate();
          syncPendingUi();
          report();
        }, 80);
      };
      document.addEventListener('__sk_flags_changed', onLocalChange);
      document.addEventListener('__sk_chain_loaded', onLocalChange);

      // 角标计数上报（去重）
      let lastBadge = '';
      function report(force = false) {
        if (!SK) return;
        try {
          const s = getStats();
          const key = `${s.enabled}:${s.loaded}:${s.pending}:${s.loadedIds.length}:${s.pendingIds.join(',')}`;
          if (!force && key === lastBadge) return;
          lastBadge = key;
          rt.sendMessage({ type: MSG.HUD_COUNT, page: SK.page ? SK.page.id : '', enabled: s.enabled, loaded: s.loaded, loadedIds: s.loadedIds, pending: s.pending, pendingIds: s.pendingIds, bootFlags: s.bootFlags, url: location.href });
        } catch (_) {}
      }
      SK.bus.on(TOPICS.FLAGS_CHANGED, (meta) => {
        setTimeout(() => { refreshGate(); syncPendingUi(); report(); }, 60);
        if (!meta || !meta.remote) rt.sendMessage({ type: MSG.FLAGS_SYNC });
      }, 'content');
      SK.bus.on(TOPICS.FEATURE_STATE, () => { SK.hud.refresh(); report(); }, 'content');

      // 与 popup / 后台通信
      rt.onMessage((msg, _sender, sendResponse) => {
        if (!msg || typeof msg.type !== 'string') return undefined;
        if (msg.type === 'SK_QUERY_TAB_STATS') {
          refreshGate();
          sendResponse({ ok: true, pageId: SK.page ? SK.page.id : null, ...getStats() });
          return true;
        }
        if (msg.type === 'SK_CHAINS_UPDATED') {
          setTimeout(() => { refreshGate(); syncPendingUi(); report(true); }, 120);
          refreshGate();
          sendResponse({ ok: true, ...getStats() });
          return true;
        }
        return undefined;
      });

      // ---- 外围 UI 组件各自隔离挂载（单个失败不影响核心与开关同步） ----
      try {
        SK.hud.mount();
      } catch (e) { console.warn('[SteamPlus] HUD mount failed:', e && e.message); }

      try {
        const moduleFeatures = {};
        for (const m of registry.modules) moduleFeatures[m.id] = registry.features.filter((f) => f.module === m.id).map((f) => f.id);
        const fabDock = createFabDock({
          doc: document, win: globalThis, specs: FAB_SPECS, moduleFeatures,
          getOn: (fid) => SK.flags.isOn(fid),
        });
        fabDock.start();
      } catch (e) { console.warn('[SteamPlus] FAB Dock init failed:', e && e.message); }

      try {
        toastRef = createReloadToast({
          doc: document,
          t: (k, p) => SK.t(k, p),
          onReload: () => { try { globalThis.location.reload(); } catch (_) {} },
        });
      } catch (e) { console.warn('[SteamPlus] Reload toast init failed:', e && e.message); }

      syncPendingUi();
      report(true);
      SK.diag.info(`booted ${SK.page ? SK.page.id : 'all-chain-scope'} v${SK.version}`);
    } catch (err) {
      if (typeof console !== 'undefined') console.error('[SteamPlus] boot failed:', err);
      try { document.documentElement.setAttribute('data-sk-boot-error', String((err && err.message) || err)); } catch (_) {}
    }
  })();
})();
