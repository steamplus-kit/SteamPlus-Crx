// Chrome scripting and dynamic content-script registration adapter.

export interface ScriptingAdapter {
  executeFiles(
    tabId: number | null | undefined,
    files: string[],
    opts?: { world?: 'ISOLATED' | 'MAIN'; injectImmediately?: boolean },
  ): Promise<{ ok: boolean; reason?: string }>;
  executeFunc<T = any>(
    tabId: number | null | undefined,
    func: (...args: any[]) => T,
    opts?: { args?: any[]; world?: 'ISOLATED' | 'MAIN' },
  ): Promise<{ ok: boolean; result?: T; reason?: string }>;
  sendMessage<T = any>(tabId: number | null | undefined, msg: unknown): Promise<{ ok: boolean; result?: T; reason?: string }>;
  queryTabs(queryInfo?: Record<string, any>): Promise<any[]>;
  register(scripts: any[]): Promise<{ ok: boolean; reason?: string }>;
  unregister(ids: string[]): Promise<{ ok: boolean; reason?: string }>;
  list(): Promise<any[]>;
  hasExec: boolean;
  hasRegister: boolean;
}

export function createScripting(api: any = (globalThis as any).chrome): ScriptingAdapter {
  const scripting = api && api.scripting;
  const hasExec = Boolean(scripting && typeof scripting.executeScript === 'function');
  const hasRegister = Boolean(scripting && typeof scripting.registerContentScripts === 'function');

  async function executeFiles(
    tabId: number | null | undefined,
    files: string[],
    { world, injectImmediately }: { world?: 'ISOLATED' | 'MAIN'; injectImmediately?: boolean } = {},
  ) {
    if (!hasExec || !tabId || !files || !files.length) return { ok: false, reason: 'unavailable' };
    try {
      const opt: Record<string, any> = { target: { tabId }, files };
      if (world) opt.world = world;
      if (injectImmediately !== undefined) opt.injectImmediately = Boolean(injectImmediately);
      await scripting.executeScript(opt);
      return { ok: true };
    } catch (e: any) { return { ok: false, reason: e?.message || String(e) }; }
  }

  async function executeFunc<T = any>(
    tabId: number | null | undefined,
    func: (...args: any[]) => T,
    { args = [], world }: { args?: any[]; world?: 'ISOLATED' | 'MAIN' } = {},
  ) {
    if (!hasExec || !tabId || typeof func !== 'function') return { ok: false, reason: 'unavailable' };
    try {
      const opt: Record<string, any> = { target: { tabId }, func, args };
      if (world) opt.world = world;
      const res = await scripting.executeScript(opt);
      const first = Array.isArray(res) && res[0];
      return { ok: true, result: first ? first.result : undefined };
    } catch (e: any) { return { ok: false, reason: e?.message || String(e) }; }
  }

  async function sendMessage<T = any>(tabId: number | null | undefined, msg: unknown) {
    const tabs = api && api.tabs;
    if (!tabs || typeof tabs.sendMessage !== 'function' || !tabId) return { ok: false, reason: 'tabs unavailable' };
    try {
      const res = await tabs.sendMessage(tabId, msg);
      return { ok: true, result: res as T };
    } catch (e: any) { return { ok: false, reason: e?.message || String(e) }; }
  }

  async function queryTabs(queryInfo: Record<string, any> = {}) {
    const tabs = api && api.tabs;
    if (!tabs || typeof tabs.query !== 'function') return [];
    try { return (await tabs.query(queryInfo)) || []; } catch (_) { return []; }
  }

  async function register(scripts: any[]) {
    if (!hasRegister || !scripts || !scripts.length) return { ok: false, reason: 'unavailable' };
    try { await scripting.registerContentScripts(scripts); return { ok: true }; }
    catch (e: any) { return { ok: false, reason: e?.message || String(e) }; }
  }

  async function unregister(ids: string[]) {
    if (!hasRegister || !ids || !ids.length) return { ok: false, reason: 'unavailable' };
    try { await scripting.unregisterContentScripts({ ids }); return { ok: true }; }
    catch (e: any) { return { ok: false, reason: e?.message || String(e) }; }
  }

  async function list() {
    if (!hasRegister || typeof scripting.getRegisteredContentScripts !== 'function') return [];
    try { return await scripting.getRegisteredContentScripts(); } catch (_) { return []; }
  }

  return { executeFiles, executeFunc, sendMessage, queryTabs, register, unregister, list, hasExec, hasRegister };
}
