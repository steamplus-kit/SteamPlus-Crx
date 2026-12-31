// Chrome tabs adapter for querying active tabs, messaging content scripts, and reloading tabs.

export interface TabsAdapter {
  queryActive(currentWindow?: boolean): Promise<{ id?: number; url?: string } | null>;
  activeUrl(): Promise<string>;
  sendToTab<T = any>(tabId: number, msg: unknown): Promise<T | null>;
  reloadTab(tabId: number | null | undefined): Promise<boolean>;
  openTab(url: string): Promise<boolean>;
  onActivated(fn: (info: { tabId: number; windowId?: number }) => void): () => void;
  onUpdated(fn: (tabId: number, change: { url?: string; status?: string }, tab?: any) => void): () => void;
}

export function createTabs(api: any = (globalThis as any).chrome): TabsAdapter {
  const tabs = api && api.tabs;

  async function queryActive(currentWindow = true) {
    if (!tabs || typeof tabs.query !== 'function') return null;
    try {
      const list = await tabs.query(currentWindow ? { active: true, currentWindow: true } : { active: true, lastFocusedWindow: true });
      return list && list[0] ? list[0] : null;
    } catch (_) { return null; }
  }

  async function activeUrl(): Promise<string> {
    const t = await queryActive();
    return t && t.url ? String(t.url) : '';
  }

  async function sendToTab<T = any>(tabId: number, msg: unknown): Promise<T | null> {
    if (!tabs || typeof tabs.sendMessage !== 'function') return null;
    try { return await tabs.sendMessage(tabId, msg); } catch (_) { return null; }
  }

  async function reloadTab(tabId: number | null | undefined): Promise<boolean> {
    if (!tabs || typeof tabs.reload !== 'function' || !tabId) return false;
    try { await tabs.reload(tabId); return true; } catch (_) { return false; }
  }

  async function openTab(url: string): Promise<boolean> {
    if (tabs && typeof tabs.create === 'function') {
      try { await tabs.create({ url }); return true; } catch (_) { /* fall back */ }
    }
    const w = typeof globalThis.open === 'function' ? globalThis.open(url, '_blank', 'noopener') : null;
    return Boolean(w);
  }

  function onActivated(fn: (info: { tabId: number; windowId?: number }) => void): () => void {
    if (!tabs || !tabs.onActivated || typeof tabs.onActivated.addListener !== 'function') return () => {};
    const h = (info: any) => fn(info);
    tabs.onActivated.addListener(h);
    return () => tabs.onActivated.removeListener(h);
  }

  function onUpdated(fn: (tabId: number, change: { url?: string; status?: string }, tab?: any) => void): () => void {
    if (!tabs || !tabs.onUpdated || typeof tabs.onUpdated.addListener !== 'function') return () => {};
    const h = (tabId: number, change: any, tab: any) => fn(tabId, change, tab);
    tabs.onUpdated.addListener(h);
    return () => tabs.onUpdated.removeListener(h);
  }

  return { queryActive, activeUrl, sendToTab, reloadTab, openTab, onActivated, onUpdated };
}
