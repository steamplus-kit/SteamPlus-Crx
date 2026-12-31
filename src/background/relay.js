// 后台消息中继：懒加载/补注入 / 开关同步 / HUD 计数汇总（角标 + 供查询的各 tab 统计缓存）。
import { MSG } from '../core/version.js';
import { chromeAdapter } from '../platform/storage.js';
import { createScripting } from '../platform/scripting.js';
import { createStore } from '../core/storage.js';
import { CHAINS, SHARED_CHAINS, FEATURE_CHAIN } from './chains.js';
import { computeTabChainTargets } from './register.js';
import { createFlags } from '../core/flags.js';

export function createRelay({ registry = globalThis.__SK_REGISTRY__, adapter = chromeAdapter(), scripting = createScripting(), action, onFlagsChanged, chains = CHAINS, sharedChains = SHARED_CHAINS } = {}) {
  /** tabId → {page, enabled, loaded, loadedIds, url, at} */
  const counts = new Map();

  function setBadge(tabId, c) {
    if (!action || !tabId) return;
    try {
      const text = c.enabled > 0 ? String(c.enabled) : '';
      if (action.setBadgeText) action.setBadgeText({ tabId, text });
      if (action.setBadgeBackgroundColor) action.setBadgeBackgroundColor({ tabId, color: c.pending > 0 ? '#d97706' : '#0ea5e9' });
      if (action.setBadgeTextColor) { try { action.setBadgeTextColor({ tabId, color: '#ffffff' }); } catch (_) {} }
    } catch (_) { /* 无 action 权限或 tab 已关 */ }
  }

  async function handle(msg, sender = {}) {
    const type = msg && msg.type;
    if (!type) return { ok: false, reason: 'empty message' };
    const tabId = (sender.tab && sender.tab.id) || msg.tabId;

    if (type === MSG.LAZY_LOAD) {
      const { module, feature } = msg;
      if (!module || !feature || !registry) return { ok: false, reason: 'bad payload' };
      const f = registry.features.find((x) => x.id === feature);
      if (!f || f.module !== module) return { ok: false, reason: 'feature/module mismatch' };

      // 找到覆盖该 feature 的业务链，按序补注入链内真实上游文件
      const chainKeys = FEATURE_CHAIN[feature] || [];
      let targetChains = chains.filter((c) => chainKeys.includes(c.key));
      if (!targetChains.length) {
        targetChains = chains.filter((c) => c.module === module);
      }
      const files = [];
      for (const c of targetChains) for (const p of c.js) {
        if (p === 'modules/bridge/sk-bridge.js' || files.includes(p)) continue;
        files.push(p);
      }
      const opts = targetChains[0] && targetChains[0].world === 'MAIN' ? { world: 'MAIN', injectImmediately: true } : { injectImmediately: true };
      const r = typeof scripting.executeFiles === 'function' ? await scripting.executeFiles(tabId, files, opts) : { ok: false, reason: 'executeFiles unavailable' };
      if (r && r.ok && typeof scripting.sendMessage === 'function' && tabId) {
        await scripting.sendMessage(tabId, { type: 'SK_CHAINS_UPDATED' });
      }
      return { ...r, module, feature, files };
    }

    if (type === MSG.FLAGS_SYNC) {
      if (typeof onFlagsChanged === 'function') { Promise.resolve(onFlagsChanged(msg, sender)).catch(() => {}); }
      return { ok: true };
    }

    if (type === MSG.FLAGS_GET) {
      if (!registry) return { ok: false, reason: 'registry missing' };
      const store = createStore({ adapter, registry });
      const state = await store.load();
      const flags = createFlags({ registry, state });
      return { ok: true, state, features: state.features, ui: state.ui, flagsOn: registry.features.filter((f) => flags.isOn(f.id)).map((f) => f.id) };
    }

    if (type === MSG.HUD_COUNT) {
      const c = {
        page: msg.page || '', enabled: Number(msg.enabled) || 0, loaded: Number(msg.loaded) || 0,
        loadedIds: Array.isArray(msg.loadedIds) ? msg.loadedIds.slice() : [],
        pending: Number(msg.pending) || 0,
        pendingIds: Array.isArray(msg.pendingIds) ? msg.pendingIds.slice() : [],
        bootFlags: msg.bootFlags && typeof msg.bootFlags === 'object' ? msg.bootFlags : null,
        url: msg.url || (sender.tab && sender.tab.url) || '', at: Date.now(),
      };
      if (tabId) { counts.set(tabId, c); setBadge(tabId, c); }
      return { ok: true, tabId: tabId || 0, count: c };
    }

    if (type === 'SK_GET_CACHED_COUNT') {
      if (tabId) return { ok: true, count: counts.get(tabId) || null };
      // 未指定 tabId（例如 popup 被当标签页激活）：回落最近上报过统计的业务标签页
      let latest = null;
      for (const [tid, c] of counts) {
        if (!latest || (c.at || 0) > (latest.at || 0)) latest = { ...c, tabId: tid };
      }
      return { ok: true, count: latest, tabId: latest ? latest.tabId : null };
    }

    return { ok: false, reason: `unknown message ${type}` };
  }

  function getCount(tabId) { return counts.get(tabId) || null; }
  function forget(tabId) { counts.delete(tabId); }

  return { handle, getCount, forget, counts };
}
