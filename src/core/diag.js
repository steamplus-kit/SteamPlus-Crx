// 诊断环形缓冲：最近 N 条 { t, level, module, feature, msg }。
// 功能点出错只影响自己：adapter 外层 try/catch → SK.fail(id, err) → 这里留痕 + HUD 标红。

export function createDiag({ limit = 200, clock = () => Date.now(), echo = false } = {}) {
  const entries = [];
  let dropped = 0;

  function push(level, msg, meta = {}) {
    const e = {
      t: clock(),
      level,
      module: meta.module || (meta.feature ? String(meta.feature).split('.')[0] : 'core'),
      feature: meta.feature || '',
      msg: msg && msg.message ? msg.message : String(msg),
    };
    if (meta.stack) e.stack = String(meta.stack).split('\n').slice(0, 4).join('\n');
    entries.push(e);
    if (entries.length > limit) { entries.shift(); dropped += 1; }
    if (echo && typeof console !== 'undefined') {
      const fn = level === 'error' ? console.error : level === 'warn' ? console.warn : console.debug;
      fn(`[SK:${e.module}${e.feature ? '/' + e.feature : ''}] ${e.msg}`);
    }
    return e;
  }

  function recent(n = 20) { return entries.slice(-n); }

  /** 导出给设置页「关于 → 诊断」的 JSON 结构 */
  function dump() {
    return { exportedAt: new Date(clock()).toISOString(), dropped, entries: entries.slice() };
  }

  return {
    info: (msg, meta) => push('info', msg, meta),
    warn: (msg, meta) => push('warn', msg, meta),
    error: (msg, meta) => push('error', msg, meta),
    push,
    recent,
    dump,
    clear: () => { entries.length = 0; dropped = 0; },
    get size() { return entries.length; },
  };
}