// Cross-module event bus with namespace-scoped unsubscription and error isolation.

export const TOPICS = Object.freeze({
  PAGE_READY: 'page:ready',
  FEATURE_ENABLED: 'feature:enabled',
  FEATURE_DISABLED: 'feature:disabled',
  FEATURE_STATE: 'feature:state',
  FLAGS_CHANGED: 'flags:changed',
  LAZY_REQUEST: 'lazy:request',
  DATA_GAMES: 'data:games',
  DATA_WISHLIST: 'data:wishlist',
  THEME_CHANGED: 'theme:changed',
  LANG_CHANGED: 'lang:changed',
} as const);

export type BusListener<T = any> = (payload: T, topic: string) => void;

export interface Bus {
  on<T = any>(topic: string, fn: BusListener<T>, ns?: string): () => void;
  once<T = any>(topic: string, fn: BusListener<T>, ns?: string): () => void;
  emit<T = any>(topic: string, payload?: T): number;
  clear(ns?: string): void;
  listenerCount(topic?: string): number;
}

export function createBus({ onError }: { onError?: (err: any, topic: string) => void } = {}): Bus {
  const map = new Map<string, Set<{ fn: BusListener; ns: string }>>();

  function on<T = any>(topic: string, fn: BusListener<T>, ns = ''): () => void {
    if (typeof topic !== 'string' || typeof fn !== 'function') {
      throw new TypeError('bus.on(topic, fn, ns?): topic must be string, fn must be function');
    }
    let set = map.get(topic);
    if (!set) { set = new Set(); map.set(topic, set); }
    const entry = { fn: fn as BusListener, ns };
    set.add(entry);
    return () => { set!.delete(entry); if (!set!.size) map.delete(topic); };
  }

  function once<T = any>(topic: string, fn: BusListener<T>, ns = ''): () => void {
    const off = on<T>(topic, (payload, t) => { off(); fn(payload, t); }, ns);
    return off;
  }

  function emit<T = any>(topic: string, payload?: T): number {
    const set = map.get(topic);
    if (!set || !set.size) return 0;
    let n = 0;
    for (const entry of [...set]) {
      try { entry.fn(payload, topic); n += 1; } catch (err) { onError?.(err, topic); }
    }
    return n;
  }

  function clear(ns?: string): void {
    if (ns === undefined) { map.clear(); return; }
    for (const [topic, set] of [...map]) {
      for (const entry of [...set]) if (entry.ns === ns) set.delete(entry);
      if (!set.size) map.delete(topic);
    }
  }

  function listenerCount(topic?: string): number {
    return topic ? (map.get(topic)?.size || 0) : [...map.values()].reduce((a, s) => a + s.size, 0);
  }

  return { on, once, emit, clear, listenerCount };
}
