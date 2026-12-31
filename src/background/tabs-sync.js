// 已打开页面的开关即时同步与免刷新补注入：
//  1. 开关变化 → 先让页内桥从 chrome.storage.local 同步 __SF_STATE__（保证上游外层守卫放行）
//  2. 分别查询 ISOLATED（桥消息）与 MAIN（executeScript func）两个世界的已执行链标记
//  3. 对「当前 URL 应开启但尚未执行」的链，用 chrome.scripting.executeScript(injectImmediately:true) 按序补注入
//  4. 串行队列 + per-tab 锁 + 注入后登记，彻底避免并发重复注入业务主文件
import { CHAINS, SHARED_CHAINS } from './chains.js';
import { computeTabChainTargets } from './register.js';
import { urlMatches } from '../core/match-pattern.js';

const ALL_MATCHES = [...new Set(CHAINS.flatMap((c) => c.matches || []))];

export function createTabSyncer({ scripting, adapter, chains = CHAINS, sharedChains = SHARED_CHAINS, bridgeSyncTimeout = 1500 } = {}) {
  const tabLocks = new Map();   // tabId -> Promise
  const localMarks = new Map(); // tabId -> { iso:Set, main:Set }（补注入成功后的本地权威记录，跨桥重启仍有效）

  async function sendBridge(tabId, msg) {
    if (typeof scripting.sendMessage === 'function') {
      const r = await scripting.sendMessage(tabId, msg);
      return r && r.ok ? r.result : null;
    }
    return null;
  }

  async function queryWorldChains(tabId, world) {
    if (typeof scripting.executeFunc !== 'function') return [];
    const r = await scripting.executeFunc(tabId, () => Object.keys(window.__SK_CHAINS__ || {}), { world });
    return (r && r.ok && Array.isArray(r.result)) ? r.result : [];
  }

  function getLocalMarks(tabId) {
    if (!localMarks.has(tabId)) localMarks.set(tabId, { iso: new Set(), main: new Set() });
    return localMarks.get(tabId);
  }

  async function syncTab(tab) {
    if (!tab || !tab.id || !/^https?:/i.test(tab.url || '')) return { ok: false, reason: 'non-http tab' };
    if (tabLocks.has(tab.id)) return tabLocks.get(tab.id);
    const task = (async () => {
      try {
        const raw = adapter ? await adapter.get('sk.v2').catch(() => null) : null;
        const fm = (raw && raw.features) || {};
        // 1. 页内桥先同步 __SF_STATE__ 与 CSS（开启或关闭都立即生效）
        const syncRes = await sendBridge(tab.id, { type: 'SK_BRIDGE_SYNC_NOW' });
        const bridgeInfo = syncRes ? await sendBridge(tab.id, { type: 'SK_BRIDGE_GET_STATUS' }) : null;
        const lm = getLocalMarks(tab.id);

        const target = computeTabChainTargets(tab.url, fm, chains, sharedChains);
        const isoLoaded = new Set([...(bridgeInfo && bridgeInfo.loadedChains || []), ...lm.iso]);
        const mainKeys = target.chains.filter((c) => c.world === 'MAIN').map((c) => c.key);
        const mainProbed = mainKeys.length ? await queryWorldChains(tab.id, 'MAIN') : [];
        const mainLoaded = new Set([...mainProbed, ...lm.main]);

        const missing = target.chains.filter((c) => !(c.world === 'MAIN' ? mainLoaded.has(c.key) : isoLoaded.has(c.key)));
        if (!missing.length) {
          // 通知 boot 刷新 ready 计数
          await sendBridge(tab.id, { type: 'SK_CHAINS_UPDATED' });
          return { ok: true, injected: 0 };
        }

        // 按 world 分组（先共享资源文件，再业务链文件，同 world 顺序执行）
        let injectedCount = 0;
        for (const world of ['ISOLATED', 'MAIN']) {
          const group = missing.filter((c) => (c.world || 'ISOLATED') === world);
          if (!group.length) continue;
          const files = [];
          if (world === 'ISOLATED') {
            for (const f of target.sharedFiles) if (!files.includes(f)) files.push(f);
          }
          for (const c of group) {
            for (const f of c.js) {
              // sk-bridge 在 MAIN 链首自带且自带幂等；ISOLATED 桥已在 document_start 静态注入，跳过避免重复执行
              if (f === 'modules/bridge/sk-bridge.js') continue;
              files.push(f);
            }
          }
          if (!files.length) continue;
          const r = await scripting.executeFiles(tab.id, files, { world, injectImmediately: true });
          if (r && r.ok) {
            for (const c of group) (world === 'MAIN' ? lm.main : lm.iso).add(c.key);
            injectedCount += group.length;
          }
        }

        await sendBridge(tab.id, { type: 'SK_CHAINS_UPDATED' });
        return { ok: true, injected: injectedCount };
      } catch (e) {
        return { ok: false, reason: e && e.message ? e.message : String(e) };
      }
    })().finally(() => { tabLocks.delete(tab.id); });
    tabLocks.set(tab.id, task);
    return task;
  }

  async function syncAllOpenTabs() {
    if (!scripting || typeof scripting.queryTabs !== 'function') return { ok: false };
    const tabs = await scripting.queryTabs({});
    const relevant = (tabs || []).filter((t) => t && t.url && /^https?:/i.test(t.url) && urlMatches(t.url, ALL_MATCHES));
    let injected = 0;
    for (const t of relevant) {
      const r = await syncTab(t);
      if (r && r.injected) injected += r.injected;
    }
    return { ok: true, tabs: relevant.length, injected };
  }

  function forget(tabId) { localMarks.delete(tabId); tabLocks.delete(tabId); }

  return { syncTab, syncAllOpenTabs, forget };
}
