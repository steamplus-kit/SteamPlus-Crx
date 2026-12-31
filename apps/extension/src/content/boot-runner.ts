// Content script kernel bootstrap: mounts SK engine, read-only HUD, FAB dock, and reload toast.
import {
  CHAINS,
  FAB_SPECS,
  FEATURE_CHAIN,
  MSG,
  REGISTRY,
  STORAGE_KEY,
  TOPICS,
  createEngine,
  isReloadFeature,
  pendingIdsOf,
  urlMatches,
} from '@steamplus/core';
import { LOCALES } from '@steamplus/core/i18n/locales-data.ts';
import { createRuntime } from '../platform/runtime.ts';
import { chromeAdapter, localMirror, subscribeStorageKey } from '../platform/storage.ts';
import { createFabDock } from './fab-dock.ts';
import { createReloadToast } from './reload-toast.ts';

export function startContentBoot() {
  const g = globalThis as any;
  if (g.__SK_BOOT_LOADED__) return;
  g.__SK_BOOT_LOADED__ = true;

  const rt = createRuntime();
  const registry = g.__SK_REGISTRY__ || REGISTRY;
  let SK: any = null;
  let lastSyncAsk = 0;
  let localBootMap: Record<string, boolean> | null = null;

  function getBootMap(): Record<string, boolean> | null {
    const w = g.__SK_BOOT_FLAGS__;
    if (w && typeof w === 'object') return w;
    return localBootMap;
  }

  function scopeIdsForPage(): string[] {
    const href = g.location.href;
    if (SK && SK.page) {
      const out: string[] = [];
      for (const f of registry.features) {
        if (!f.pages.includes(SK.page.id)) continue;
        const keys = FEATURE_CHAIN[f.id] || [];
        if (!keys.length) { out.push(f.id); continue; }
        const matched = keys.some((k: string) => CHAINS.some((c) => c.key === k && urlMatches(href, c.matches, c.excludeMatches)));
        if (matched) out.push(f.id);
      }
      if (out.length) return out;
    }
    const set = new Set<string>();
    for (const c of CHAINS) {
      if (urlMatches(href, c.matches, c.excludeMatches)) {
        for (const fid of c.features) set.add(fid);
      }
    }
    return [...set];
  }

  function reloadRelevantIds(): string[] {
    const href = g.location.href;
    const pid = SK && SK.page ? SK.page.id : null;
    return registry.features
      .filter((f: any) => {
        if (!isReloadFeature(f.id)) return false;
        if (pid && f.pages.includes(pid)) return true;
        const keys = FEATURE_CHAIN[f.id] || [];
        return keys.some((k: string) => CHAINS.some((c) => c.key === k && urlMatches(href, c.matches, c.excludeMatches)));
      })
      .map((f: any) => f.id);
  }

  function currentPendingIds(): string[] {
    return pendingIdsOf(reloadRelevantIds(), (id) => (SK ? SK.flags.isOn(id) : false), getBootMap());
  }

  function injectedChainKeys(): Set<string> {
    const out = new Set<string>();
    try { for (const k of Object.keys(g.__SK_CHAINS__ || {})) out.add(k); } catch (_) {}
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
    const missing: string[] = [];
    for (const f of registry.features) {
      if (!scope.has(f.id) || !SK.flags.isOn(f.id)) continue;
      if (pendingSet.has(f.id)) continue;
      const keys = FEATURE_CHAIN[f.id] || [];
      const chainLoaded = !keys.length || keys.some((k: string) => injected.has(k));
      if (chainLoaded) SK.gate.ready(f.id);
      else missing.push(f.id);
    }
    if (missing.length && Date.now() - lastSyncAsk > 1800) {
      lastSyncAsk = Date.now();
      void rt.sendMessage({ type: MSG.FLAGS_SYNC });
    }
  }

  function getStats() {
    if (!SK) return { enabled: 0, loaded: 0, loadedIds: [] as string[], scopeIds: [] as string[], pending: 0, pendingIds: [] as string[], bootFlags: getBootMap() };
    const scopeIds = scopeIdsForPage();
    const pendingIds = currentPendingIds();
    const pSet = new Set(pendingIds);
    const loadedIds: string[] = [];
    let enabled = 0;
    for (const id of scopeIds) {
      if (!SK.flags.isOn(id)) continue;
      enabled += 1;
      if (!pSet.has(id) && SK.gate.stateOf(id) === 'loaded') loadedIds.push(id);
    }
    return { enabled, loaded: loadedIds.length, loadedIds, scopeIds, pending: pendingIds.length, pendingIds, bootFlags: getBootMap() };
  }

  void (async () => {
    try {
      const engine = createEngine({
        registry,
        locales: LOCALES,
        adapter: chromeAdapter(),
        mirror: localMirror(globalThis),
        doc: document,
        url: location.href,
        navLang: rt.getUILanguage() || navigator.language || 'zh-CN',
        onOpenSettings: () => {
          if (!rt.openOptionsPage()) {
            try { void rt.sendMessage({ type: 'SK_OPEN_SETTINGS' }); } catch (_) {}
          }
        },
        onReloadPage: () => { try { g.location.reload(); } catch (_) {} },
        getPendingIds: () => currentPendingIds(),
        getScopeIds: () => scopeIdsForPage(),
      });

      SK = await engine.init();
      if (!localBootMap) localBootMap = Object.assign({}, (SK.flags && SK.flags.state && SK.flags.state.features) || {});
      SK.attachGlobal();
      refreshGate();

      let toastRef: ReturnType<typeof createReloadToast> | null = null;
      function syncPendingUi() {
        if (!SK) return;
        const ids = currentPendingIds();
        if (toastRef) {
          try {
            toastRef.update(ids.map((id) => ({
              id,
              name: SK.t(`feature.${id}.name`),
              on: SK.flags.isOn(id),
            })));
          } catch (_) {}
        }
        try { SK.hud.refresh(); } catch (_) {}
      }

      let lastBadge = '';
      function report(force = false) {
        if (!SK) return;
        try {
          const s = getStats();
          const key = `${s.enabled}:${s.loaded}:${s.pending}:${s.loadedIds.length}:${s.pendingIds.join(',')}`;
          if (!force && key === lastBadge) return;
          lastBadge = key;
          void rt.sendMessage({
            type: MSG.HUD_COUNT,
            page: SK.page ? SK.page.id : '',
            enabled: s.enabled,
            loaded: s.loaded,
            loadedIds: s.loadedIds,
            scopeIds: s.scopeIds,
            pending: s.pending,
            pendingIds: s.pendingIds,
            bootFlags: s.bootFlags,
            url: location.href,
          });
        } catch (_) {}
      }

      subscribeStorageKey(STORAGE_KEY, (next) => {
        if (SK && next) {
          try { SK.syncState(next); } catch (e) { try { console.warn('[SteamPlus] syncState failed', e); } catch (_) {} }
          refreshGate();
          syncPendingUi();
          report(true);
        }
      });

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

      SK.bus.on(TOPICS.FLAGS_CHANGED, (meta: any) => {
        setTimeout(() => { refreshGate(); syncPendingUi(); report(); }, 60);
        if (!meta || !meta.remote) void rt.sendMessage({ type: MSG.FLAGS_SYNC });
      }, 'content');
      SK.bus.on(TOPICS.FEATURE_STATE, () => { SK.hud.refresh(); report(); }, 'content');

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

      try {
        SK.hud.mount();
      } catch (e: any) { console.warn('[SteamPlus] HUD mount failed:', e?.message || e); }

      try {
        const moduleFeatures: Record<string, string[]> = {};
        for (const m of registry.modules) moduleFeatures[m.id] = registry.features.filter((f: any) => f.module === m.id).map((f: any) => f.id);
        const fabDock = createFabDock({
          doc: document,
          win: globalThis,
          specs: FAB_SPECS,
          moduleFeatures,
          getOn: (fid) => SK.flags.isOn(fid),
        });
        fabDock.start();
      } catch (e: any) { console.warn('[SteamPlus] FAB Dock init failed:', e?.message || e); }

      try {
        toastRef = createReloadToast({
          doc: document,
          t: (k, p) => SK.t(k, p),
          onReload: () => { try { g.location.reload(); } catch (_) {} },
        });
      } catch (e: any) { console.warn('[SteamPlus] Reload toast init failed:', e?.message || e); }

      syncPendingUi();
      report(true);
      SK.diag.info(`booted ${SK.page ? SK.page.id : 'all-chain-scope'} v${SK.version}`);
    } catch (err: any) {
      if (typeof console !== 'undefined') console.error('[SteamPlus] boot failed:', err);
      try { document.documentElement.setAttribute('data-sk-boot-error', String(err?.message || err)); } catch (_) {}
    }
  })();
}
