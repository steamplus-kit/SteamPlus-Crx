// chrome.scripting 适配：业务链补注入 / 动态注册 content scripts（支持 MAIN 世界与 injectImmediately）

export function createScripting(api = globalThis.chrome) {
  const scripting = api && api.scripting;
  const hasExec = !!(scripting && typeof scripting.executeScript === 'function');
  const hasRegister = !!(scripting && typeof scripting.registerContentScripts === 'function');

  async function executeFiles(tabId, files, { world, injectImmediately } = {}) {
    if (!hasExec || !tabId || !files || !files.length) return { ok: false, reason: 'unavailable' };
    try {
      const opt = { target: { tabId }, files };
      if (world) opt.world = world;
      if (injectImmediately !== undefined) opt.injectImmediately = !!injectImmediately;
      await scripting.executeScript(opt);
      return { ok: true };
    } catch (e) { return { ok: false, reason: e.message }; }
  }

  async function executeFunc(tabId, func, { args = [], world } = {}) {
    if (!hasExec || !tabId || typeof func !== 'function') return { ok: false, reason: 'unavailable' };
    try {
      const opt = { target: { tabId }, func, args };
      if (world) opt.world = world;
      const res = await scripting.executeScript(opt);
      const first = Array.isArray(res) && res[0];
      return { ok: true, result: first ? first.result : undefined };
    } catch (e) { return { ok: false, reason: e.message }; }
  }

  async function sendMessage(tabId, msg) {
    const tabs = api && api.tabs;
    if (!tabs || typeof tabs.sendMessage !== 'function' || !tabId) return { ok: false, reason: 'tabs unavailable' };
    try {
      const res = await tabs.sendMessage(tabId, msg);
      return { ok: true, result: res };
    } catch (e) { return { ok: false, reason: e.message }; }
  }

  async function queryTabs(queryInfo = {}) {
    const tabs = api && api.tabs;
    if (!tabs || typeof tabs.query !== 'function') return [];
    try { return (await tabs.query(queryInfo)) || []; } catch (_) { return []; }
  }

  async function register(scripts) {
    if (!hasRegister || !scripts || !scripts.length) return { ok: false, reason: 'unavailable' };
    try { await scripting.registerContentScripts(scripts); return { ok: true }; }
    catch (e) { return { ok: false, reason: e.message }; }
  }

  async function unregister(ids) {
    if (!hasRegister || !ids || !ids.length) return { ok: false, reason: 'unavailable' };
    try { await scripting.unregisterContentScripts({ ids }); return { ok: true }; }
    catch (e) { return { ok: false, reason: e.message }; }
  }

  async function list() {
    if (!hasRegister || typeof scripting.getRegisteredContentScripts !== 'function') return [];
    try { return await scripting.getRegisteredContentScripts(); } catch (_) { return []; }
  }

  return { executeFiles, executeFunc, sendMessage, queryTabs, register, unregister, list, hasExec, hasRegister };
}
