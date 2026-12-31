// Live diff-injection of newly enabled chains into already-open tabs.
import {
  CHAINS,
  SHARED_CHAINS,
  urlMatches,
  type ChainSpec,
  type SharedChainSpec,
  type StorageAdapter,
} from '@steamplus/core';
import type { ScriptingAdapter } from '../platform/scripting.ts';
import { computeTabChainTargets } from './register.ts';

const ALL_MATCHES = [...new Set(CHAINS.flatMap((c) => c.matches || []))];

export function createTabSyncer({
  scripting,
  adapter,
  chains = CHAINS,
  sharedChains = SHARED_CHAINS,
}: {
  scripting: ScriptingAdapter;
  adapter?: StorageAdapter | null;
  chains?: ChainSpec[];
  sharedChains?: SharedChainSpec[];
}) {
  const tabLocks = new Map<number, Promise<any>>();
  const localMarks = new Map<number, { iso: Set<string>; main: Set<string> }>();

  async function sendBridge(tabId: number, msg: unknown) {
    if (typeof scripting.sendMessage === 'function') {
      const r = await scripting.sendMessage(tabId, msg);
      return r && r.ok ? r.result : null;
    }
    return null;
  }

  async function queryWorldChains(tabId: number, world: 'ISOLATED' | 'MAIN'): Promise<string[]> {
    if (typeof scripting.executeFunc !== 'function') return [];
    const r = await scripting.executeFunc(tabId, () => Object.keys((window as any).__SK_CHAINS__ || {}), { world });
    return r && r.ok && Array.isArray(r.result) ? r.result : [];
  }

  function getLocalMarks(tabId: number) {
    if (!localMarks.has(tabId)) localMarks.set(tabId, { iso: new Set(), main: new Set() });
    return localMarks.get(tabId)!;
  }

  async function syncTab(tab: { id?: number; url?: string }) {
    if (!tab || !tab.id || !/^https?:/i.test(tab.url || '')) return { ok: false, reason: 'non-http tab' };
    const tabId = tab.id;
    const tabUrl = tab.url!;
    if (tabLocks.has(tabId)) return tabLocks.get(tabId)!;

    const task = (async () => {
      try {
        const raw = adapter ? await adapter.get('sk.v2').catch(() => null) : null;
        const fm: Record<string, boolean> = (raw && raw.features) || {};
        const syncRes = await sendBridge(tabId, { type: 'SK_BRIDGE_SYNC_NOW' });
        const bridgeInfo = syncRes ? await sendBridge(tabId, { type: 'SK_BRIDGE_GET_STATUS' }) : null;
        const lm = getLocalMarks(tabId);

        const target = computeTabChainTargets(tabUrl, fm, chains, sharedChains);
        const isoLoaded = new Set<string>([...((bridgeInfo && bridgeInfo.loadedChains) || []), ...lm.iso]);
        const mainKeys = target.chains.filter((c) => c.world === 'MAIN').map((c) => c.key);
        const mainProbed = mainKeys.length ? await queryWorldChains(tabId, 'MAIN') : [];
        const mainLoaded = new Set<string>([...mainProbed, ...lm.main]);

        const missing = target.chains.filter((c) => !(c.world === 'MAIN' ? mainLoaded.has(c.key) : isoLoaded.has(c.key)));
        if (!missing.length) {
          await sendBridge(tabId, { type: 'SK_CHAINS_UPDATED' });
          return { ok: true, injected: 0 };
        }

        let injectedCount = 0;
        for (const world of ['ISOLATED', 'MAIN'] as const) {
          const group = missing.filter((c) => (c.world || 'ISOLATED') === world);
          if (!group.length) continue;
          const files: string[] = [];
          if (world === 'ISOLATED') {
            for (const f of target.sharedFiles) if (!files.includes(f)) files.push(f);
          }
          for (const c of group) {
            for (const f of c.js) {
              if (f === 'modules/bridge/sk-bridge.js') continue;
              files.push(f);
            }
          }
          if (!files.length) continue;
          const r = await scripting.executeFiles(tabId, files, { world, injectImmediately: true });
          if (r && r.ok) {
            for (const c of group) (world === 'MAIN' ? lm.main : lm.iso).add(c.key);
            injectedCount += group.length;
          }
        }

        await sendBridge(tabId, { type: 'SK_CHAINS_UPDATED' });
        return { ok: true, injected: injectedCount };
      } catch (e: any) {
        return { ok: false, reason: e?.message || String(e) };
      }
    })().finally(() => { tabLocks.delete(tabId); });

    tabLocks.set(tabId, task);
    return task;
  }

  async function syncAllOpenTabs() {
    if (!scripting || typeof scripting.queryTabs !== 'function') return { ok: false };
    const tabs = await scripting.queryTabs({});
    const relevant = (tabs || []).filter((t: any) => t && t.url && /^https?:/i.test(t.url) && urlMatches(t.url, ALL_MATCHES));
    let injected = 0;
    for (const t of relevant) {
      const r = await syncTab(t);
      if (r && r.injected) injected += r.injected;
    }
    return { ok: true, tabs: relevant.length, injected };
  }

  function forget(tabId: number) { localMarks.delete(tabId); tabLocks.delete(tabId); }

  return { syncTab, syncAllOpenTabs, forget };
}
