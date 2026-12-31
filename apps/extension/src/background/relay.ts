// Background message relay for lazy chain loading, flag queries, and per-tab HUD badge counts.
import {
  CHAINS,
  FEATURE_CHAIN,
  MSG,
  REGISTRY,
  createFlags,
  createStore,
  type ChainSpec,
  type Registry,
  type StorageAdapter,
} from '@steamplus/core';
import { createScripting, type ScriptingAdapter } from '../platform/scripting.ts';
import { chromeAdapter } from '../platform/storage.ts';

export interface TabHudCount {
  page: string;
  enabled: number;
  loaded: number;
  loadedIds: string[];
  scopeIds?: string[];
  pending: number;
  pendingIds: string[];
  bootFlags: Record<string, boolean> | null;
  url: string;
  at: number;
  tabId?: number;
}

export function createRelay({
  registry = REGISTRY,
  adapter = chromeAdapter(),
  scripting = createScripting(),
  action,
  onFlagsChanged,
  chains = CHAINS,
}: {
  registry?: Registry;
  adapter?: StorageAdapter;
  scripting?: Pick<ScriptingAdapter, 'executeFiles'> & Partial<ScriptingAdapter>;
  action?: any;
  onFlagsChanged?: (msg: any, sender: any) => unknown;
  chains?: ChainSpec[];
} = {}) {
  const counts = new Map<number, TabHudCount>();

  function setBadge(tabId: number, c: TabHudCount) {
    if (!action || !tabId) return;
    try {
      const text = c.enabled > 0 ? String(c.enabled) : '';
      if (action.setBadgeText) action.setBadgeText({ tabId, text });
      if (action.setBadgeBackgroundColor) action.setBadgeBackgroundColor({ tabId, color: c.pending > 0 ? '#d97706' : '#0ea5e9' });
      if (action.setBadgeTextColor) { try { action.setBadgeTextColor({ tabId, color: '#ffffff' }); } catch (_) {} }
    } catch (_) { /* tab closed or action unavailable */ }
  }

  async function handle(msg: any, sender: any = {}) {
    const type = msg && msg.type;
    if (!type) return { ok: false, reason: 'empty message' };
    const tabId: number | undefined = (sender.tab && sender.tab.id) || msg.tabId;

    if (type === MSG.LAZY_LOAD) {
      const { module, feature } = msg;
      if (!module || !feature || !registry) return { ok: false, reason: 'bad payload' };
      const f = registry.features.find((x) => x.id === feature);
      if (!f || f.module !== module) return { ok: false, reason: 'feature/module mismatch' };

      const chainKeys = FEATURE_CHAIN[feature] || [];
      let targetChains = chains.filter((c) => chainKeys.includes(c.key));
      if (!targetChains.length) targetChains = chains.filter((c) => c.module === module);
      const files: string[] = [];
      for (const c of targetChains) {
        for (const p of c.js) {
          if (p === 'modules/bridge/sk-bridge.js' || files.includes(p)) continue;
          files.push(p);
        }
      }
      const opts = targetChains[0] && targetChains[0].world === 'MAIN'
        ? { world: 'MAIN' as const, injectImmediately: true }
        : { injectImmediately: true };
      const r = typeof scripting.executeFiles === 'function'
        ? await scripting.executeFiles(tabId, files, opts)
        : { ok: false, reason: 'executeFiles unavailable' };
      if (r && r.ok && typeof scripting.sendMessage === 'function' && tabId) {
        await scripting.sendMessage(tabId, { type: 'SK_CHAINS_UPDATED' });
      }
      return { ...r, module, feature, files };
    }

    if (type === MSG.FLAGS_SYNC) {
      if (typeof onFlagsChanged === 'function') Promise.resolve(onFlagsChanged(msg, sender)).catch(() => {});
      return { ok: true };
    }

    if (type === MSG.FLAGS_GET) {
      if (!registry) return { ok: false, reason: 'registry missing' };
      const store = createStore({ adapter, registry });
      const state = await store.load();
      const flags = createFlags({ registry, state });
      return {
        ok: true,
        state,
        features: state.features,
        ui: state.ui,
        flagsOn: registry.features.filter((f) => flags.isOn(f.id)).map((f) => f.id),
      };
    }

    if (type === MSG.HUD_COUNT) {
      const c: TabHudCount = {
        page: msg.page || '',
        enabled: Number(msg.enabled) || 0,
        loaded: Number(msg.loaded) || 0,
        loadedIds: Array.isArray(msg.loadedIds) ? msg.loadedIds.slice() : [],
        scopeIds: Array.isArray(msg.scopeIds) ? msg.scopeIds.slice() : undefined,
        pending: Number(msg.pending) || 0,
        pendingIds: Array.isArray(msg.pendingIds) ? msg.pendingIds.slice() : [],
        bootFlags: msg.bootFlags && typeof msg.bootFlags === 'object' ? msg.bootFlags : null,
        url: msg.url || (sender.tab && sender.tab.url) || '',
        at: Date.now(),
      };
      if (tabId) { counts.set(tabId, c); setBadge(tabId, c); }
      return { ok: true, tabId: tabId || 0, count: c };
    }

    if (type === 'SK_GET_CACHED_COUNT') {
      const reqTabId = Number(msg.tabId) || 0;
      if (reqTabId) {
        const hit = counts.get(reqTabId) || null;
        return { ok: true, count: hit ? { ...hit, tabId: reqTabId } : null, tabId: hit ? reqTabId : null };
      }
      let latest: TabHudCount | null = null;
      for (const [tid, c] of counts) {
        if (!latest || (c.at || 0) > (latest.at || 0)) latest = { ...c, tabId: tid };
      }
      return { ok: true, count: latest, tabId: latest ? latest.tabId : null };
    }

    return { ok: false, reason: `unknown message ${type}` };
  }

  function getCount(tabId: number) { return counts.get(tabId) || null; }
  function forget(tabId: number) { counts.delete(tabId); }

  return { handle, getCount, forget, counts };
}
