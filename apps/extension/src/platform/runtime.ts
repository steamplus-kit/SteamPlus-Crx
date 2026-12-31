// Chrome runtime and i18n adapter used by extension UI and content scripts.

export interface RuntimeAdapter {
  id(): string;
  getURL(path: string): string;
  getUILanguage(): string;
  getManifest(): Record<string, any>;
  sendMessage<T = any>(msg: unknown): Promise<T | null>;
  openOptionsPage(): boolean;
  onMessage(fn: (msg: any, sender: any, sendResponse: (res?: any) => void) => boolean | void | undefined): () => void;
  onInstalled(fn: (details: any) => void): () => void;
}

export function createRuntime(api: any = (globalThis as any).chrome): RuntimeAdapter {
  const rt = api && api.runtime;
  return {
    id() { return rt && rt.id ? String(rt.id) : ''; },
    getURL(p: string) { return rt && typeof rt.getURL === 'function' ? rt.getURL(p) : p; },
    getUILanguage() {
      return (api && api.i18n && typeof api.i18n.getUILanguage === 'function' && api.i18n.getUILanguage()) || '';
    },
    getManifest() {
      try { return rt && rt.getManifest ? rt.getManifest() : {}; } catch (_) { return {}; }
    },
    async sendMessage<T = any>(msg: unknown): Promise<T | null> {
      if (!rt || typeof rt.sendMessage !== 'function') return null;
      try { return await rt.sendMessage(msg); } catch (_) { return null; }
    },
    openOptionsPage() {
      if (rt && typeof rt.openOptionsPage === 'function') {
        try { rt.openOptionsPage(); return true; } catch (_) { return false; }
      }
      return false;
    },
    onMessage(fn) {
      if (!rt || !rt.onMessage || typeof rt.onMessage.addListener !== 'function') return () => {};
      const listener = (msg: any, sender: any, sendResponse: (res?: any) => void) => fn(msg, sender, sendResponse);
      rt.onMessage.addListener(listener);
      return () => { try { rt.onMessage.removeListener(listener); } catch (_) {} };
    },
    onInstalled(fn) {
      if (!rt || !rt.onInstalled) return () => {};
      rt.onInstalled.addListener(fn);
      return () => rt.onInstalled.removeListener(fn);
    },
  };
}
