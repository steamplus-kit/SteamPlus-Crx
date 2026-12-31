import { MSG, STORAGE_KEY } from '@steamplus/core';
import { createGmProxy } from '../src/background/gm-proxy.ts';
import { syncChainRegistrations } from '../src/background/register.ts';
import { createRelay } from '../src/background/relay.ts';
import { createTabSyncer } from '../src/background/tabs-sync.ts';
import { createScripting } from '../src/platform/scripting.ts';
import { chromeAdapter, onStorageChanged } from '../src/platform/storage.ts';

export default defineBackground(() => {
  const api = (globalThis as any).chrome;
  const adapter = chromeAdapter(api);
  const scripting = createScripting(api);
  const gmProxy = createGmProxy({ api });
  const tabSyncer = createTabSyncer({ scripting, adapter });

  let syncTimer: ReturnType<typeof setTimeout> | null = null;
  let chainSeq: Promise<unknown> = Promise.resolve();

  function runFullSync(reason = '') {
    chainSeq = chainSeq.then(async () => {
      try {
        await syncChainRegistrations({ adapter, scripting });
        await tabSyncer.syncAllOpenTabs();
      } catch (e: any) {
        if (typeof console !== 'undefined') console.warn('[SteamPlus] sync failed:', reason, e?.message || e);
      }
    }, () => {});
    return chainSeq;
  }

  function scheduleSync(delay = 120) {
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(() => { syncTimer = null; void runFullSync('schedule'); }, delay);
  }

  const relay = createRelay({
    adapter,
    scripting,
    action: api && api.action,
    onFlagsChanged: () => scheduleSync(40),
  });

  if (api && api.runtime) {
    api.runtime.onInstalled?.addListener(() => { void runFullSync('installed'); });
    api.runtime.onStartup?.addListener(() => { void runFullSync('startup'); });
    api.runtime.onMessage?.addListener((msg: any, sender: any, sendResponse: (res: any) => void) => {
      const gmRes = gmProxy.handle(msg, sender);
      if (gmRes) {
        Promise.resolve(gmRes).then(
          sendResponse,
          (e) => sendResponse({ ok: false, error: String(e?.message || e) }),
        );
        return true;
      }
      if (msg && (msg.type === 'SK_SYNC_REGISTRATIONS' || msg.type === MSG.FLAGS_SYNC)) {
        runFullSync('message:' + msg.type).then(
          () => sendResponse({ ok: true }),
          () => sendResponse({ ok: true }),
        );
        return true;
      }
      Promise.resolve(relay.handle(msg, sender)).then(
        (r) => sendResponse(r),
        (e) => sendResponse({ ok: false, reason: e?.message ? e.message : String(e) }),
      );
      return true;
    });
  }

  onStorageChanged(api, STORAGE_KEY, () => scheduleSync(80));

  if (api && api.tabs) {
    api.tabs.onRemoved?.addListener((tabId: number) => {
      relay.forget(tabId);
      tabSyncer.forget(tabId);
    });
    api.tabs.onActivated?.addListener(({ tabId }: { tabId: number }) => {
      const c = relay.getCount(tabId);
      if (c && api.action && api.action.setBadgeText) {
        try { api.action.setBadgeText({ tabId, text: c.enabled > 0 ? String(c.enabled) : '' }); } catch (_) {}
      }
    });
  }

  setTimeout(() => { void runFullSync('cold-start'); }, 150);
});
