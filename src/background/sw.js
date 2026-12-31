// Service Worker 入口（MV3 module）：动态业务链注册 + 已打开页补注入 + 消息中继 + GM 跨域代理
import { STORAGE_KEY, MSG } from '../core/version.js';
import '../core/registry.generated.js';
import { chromeAdapter, onStorageChanged } from '../platform/storage.js';
import { createScripting } from '../platform/scripting.js';
import { syncChainRegistrations } from './register.js';
import { createTabSyncer } from './tabs-sync.js';
import { createRelay } from './relay.js';
import { createGmProxy } from './gm-proxy.js';

const api = globalThis.chrome;
const adapter = chromeAdapter(api);
const scripting = createScripting(api);
const gmProxy = createGmProxy({ api });
const tabSyncer = createTabSyncer({ scripting, adapter });

let syncTimer = null;
let regSyncTimer = null;
let chainSeq = Promise.resolve();

/** 串行排队执行「动态注册同步 + 已打开 tab 差集补注入」，防止并发重入 */
function runFullSync(reason = '') {
  chainSeq = chainSeq.then(async () => {
    try {
      await syncChainRegistrations({ adapter, scripting });
      await tabSyncer.syncAllOpenTabs();
    } catch (e) {
      if (typeof console !== 'undefined') console.warn('[SteamPlus] sync failed:', reason, e && e.message);
    }
  }, () => {});
  return chainSeq;
}

function scheduleSync(delay = 120) {
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => { syncTimer = null; runFullSync('schedule'); }, delay);
}

function scheduleRegisterOnly(delay = 120) {
  if (regSyncTimer) clearTimeout(regSyncTimer);
  regSyncTimer = setTimeout(() => {
    regSyncTimer = null;
    syncChainRegistrations({ adapter, scripting }).catch(() => {});
  }, delay);
}

const relay = createRelay({
  adapter, scripting, action: api && api.action,
  onFlagsChanged: () => scheduleSync(40),
});

if (api && api.runtime) {
  api.runtime.onInstalled.addListener(() => { runFullSync('installed'); });
  api.runtime.onStartup.addListener(() => { runFullSync('startup'); });
  api.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    // 1) GM 代理类消息优先处理
    const gmRes = gmProxy.handle(msg, sender);
    if (gmRes) {
      Promise.resolve(gmRes).then(sendResponse, (e) => sendResponse({ ok: false, error: String((e && e.message) || e) }));
      return true;
    }
    // 2) 显式要求重新同步动态注入 + 补注入
    if (msg && (msg.type === 'SK_SYNC_REGISTRATIONS' || msg.type === MSG.FLAGS_SYNC)) {
      runFullSync('message:' + msg.type).then(() => sendResponse({ ok: true }), () => sendResponse({ ok: true }));
      return true;
    }
    // 3) 其它消息交给 relay（异步统一 sendResponse）
    Promise.resolve(relay.handle(msg, sender)).then(
      (r) => sendResponse(r),
      (e) => sendResponse({ ok: false, reason: e && e.message ? e.message : String(e) }),
    );
    return true;
  });
}

// chrome.storage.local 的 sk.v2 变更：立即对齐动态注册，并对已打开页面补注入
onStorageChanged(api, STORAGE_KEY, () => scheduleSync(80));

if (api && api.tabs) {
  if (api.tabs.onRemoved) api.tabs.onRemoved.addListener((tabId) => { relay.forget(tabId); tabSyncer.forget(tabId); });
  // tab 切到后台再回来时，校正一次角标计数（若缓存仍在）
  if (api.tabs.onActivated) {
    api.tabs.onActivated.addListener(({ tabId }) => {
      const c = relay.getCount(tabId);
      if (c && api.action && api.action.setBadgeText) {
        try { api.action.setBadgeText({ tabId, text: c.enabled > 0 ? String(c.enabled) : '' }); } catch (_) {}
      }
    });
  }
}

// Service Worker 冷启动：先对齐动态注册（保证下次导航按最新开关注入）
setTimeout(() => runFullSync('cold-start'), 150);
