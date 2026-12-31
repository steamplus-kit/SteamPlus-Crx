// Ring-buffer diagnostic log isolating per-feature runtime warnings and errors.

export type DiagLevel = 'info' | 'warn' | 'error';

export interface DiagEntry {
  t: number;
  level: DiagLevel;
  module: string;
  feature: string;
  msg: string;
  stack?: string;
}

export interface DiagMeta {
  module?: string;
  feature?: string;
  stack?: string;
}

export interface Diag {
  info(msg: unknown, meta?: DiagMeta): DiagEntry;
  warn(msg: unknown, meta?: DiagMeta): DiagEntry;
  error(msg: unknown, meta?: DiagMeta): DiagEntry;
  push(level: DiagLevel, msg: unknown, meta?: DiagMeta): DiagEntry;
  recent(n?: number): DiagEntry[];
  dump(): { exportedAt: string; dropped: number; entries: DiagEntry[] };
  clear(): void;
  readonly size: number;
}

export function createDiag({
  limit = 200,
  clock = () => Date.now(),
  echo = false,
}: {
  limit?: number;
  clock?: () => number;
  echo?: boolean;
} = {}): Diag {
  const entries: DiagEntry[] = [];
  let dropped = 0;

  function push(level: DiagLevel, msg: unknown, meta: DiagMeta = {}): DiagEntry {
    const e: DiagEntry = {
      t: clock(),
      level,
      module: meta.module || (meta.feature ? (String(meta.feature).split('.')[0] || 'core') : 'core'),
      feature: meta.feature || '',
      msg: msg && typeof msg === 'object' && 'message' in msg ? String((msg as Error).message) : String(msg),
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

  function recent(n = 20): DiagEntry[] { return entries.slice(-n); }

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
