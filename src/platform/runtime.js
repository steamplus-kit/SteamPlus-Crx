// chrome.runtime / chrome.i18n 适配：扩展页面与 UI 层统一经此访问，不直接碰 chrome.*
export function createRuntime(api = globalThis.chrome) {
  const rt = api && api.runtime;
  return {
    id() { return rt && rt.id ? rt.id : ''; },
    getURL(p) { return rt && typeof rt.getURL === 'function' ? rt.getURL(p) : p; },
    getUILanguage() { return (api && api.i18n && typeof api.i18n.getUILanguage === 'function' && api.i18n.getUILanguage()) || ''; },
    getManifest() { try { return rt && rt.getManifest ? rt.getManifest() : {}; } catch (_) { return {}; } },
    async sendMessage(msg) {
      if (!rt || typeof rt.sendMessage !== 'function') return null;
      try { return await rt.sendMessage(msg); } catch (_) { return null; }
    },
    openOptionsPage() {
      if (rt && typeof rt.openOptionsPage === 'function') { try { rt.openOptionsPage(); return true; } catch (_) { return false; } }
      return false;
    },
    /** 监听扩展消息（仅响应特定 type；异步处理请 return true 并调 sendResponse） */
    onMessage(fn) {
      if (!rt || !rt.onMessage || typeof rt.onMessage.addListener !== 'function') return () => {};
      const listener = (msg, sender, sendResponse) => fn(msg, sender, sendResponse);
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