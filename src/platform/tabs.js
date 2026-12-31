// chrome.tabs 适配：当前标签页 URL / 打开设置页；Node 下返回空桩。

export function createTabs(api = globalThis.chrome) {
  const tabs = api && api.tabs;

  async function queryActive(currentWindow = true) {
    if (!tabs || typeof tabs.query !== 'function') return null;
    try {
      const list = await tabs.query(currentWindow ? { active: true, currentWindow: true } : { active: true, lastFocusedWindow: true });
      return list && list[0] ? list[0] : null;
    } catch (_) { return null; }
  }

  async function activeUrl() {
    const t = await queryActive();
    return t && t.url ? t.url : '';
  }

  async function sendToTab(tabId, msg) {
    if (!tabs || typeof tabs.sendMessage !== 'function') return null;
    try { return await tabs.sendMessage(tabId, msg); } catch (_) { return null; }
  }

  async function reloadTab(tabId) {
    if (!tabs || typeof tabs.reload !== 'function' || !tabId) return false;
    try { await tabs.reload(tabId); return true; } catch (_) { return false; }
  }

  function onActivated(fn) {
    if (!tabs || !tabs.onActivated || typeof tabs.onActivated.addListener !== 'function') return () => {};
    const h = (info) => fn(info);
    tabs.onActivated.addListener(h);
    return () => tabs.onActivated.removeListener(h);
  }

  function onUpdated(fn) {
    if (!tabs || !tabs.onUpdated || typeof tabs.onUpdated.addListener !== 'function') return () => {};
    const h = (tabId, change, tab) => fn(tabId, change, tab);
    tabs.onUpdated.addListener(h);
    return () => tabs.onUpdated.removeListener(h);
  }

  return { queryActive, activeUrl, sendToTab, reloadTab, onActivated, onUpdated };
}