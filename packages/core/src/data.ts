// Shared cross-script data provider registry (SK.data).
import { TOPICS, type Bus } from './bus.ts';
import type { Diag } from './diag.ts';

const TOPIC_BY_NAME: Record<string, string> = {
  games: TOPICS.DATA_GAMES,
  wishlist: TOPICS.DATA_WISHLIST,
};

export interface DataProviderSpec<T = any> {
  topic?: string;
  version?: string;
  ready?: Promise<unknown>;
  value?: T;
  push?: (setter: (val: T) => void) => void;
}

export function createData({ bus, diag }: { bus?: Bus; diag?: Diag } = {}) {
  const providers = new Map<string, any>();

  function register<T = any>(name: string, provider: DataProviderSpec<T> = {}) {
    if (!name || typeof name !== 'string') throw new TypeError('SK.data.register(name, provider): name required');
    if (providers.has(name)) throw new Error(`SK.data.register: provider "${name}" already registered`);
    const topic = provider.topic || TOPIC_BY_NAME[name] || `data:${name}`;
    const subs = new Set<(val: T, meta: { name: string; topic: string; replay?: boolean }) => void>();
    let value: T | null = provider.value !== undefined ? provider.value : null;
    const rec = {
      name,
      version: provider.version || '1.0.0',
      ready: provider.ready || Promise.resolve(),
      topic,
      get value() { return value; },
      get() { return value; },
      subscribe(fn: (val: T, meta: { name: string; topic: string; replay?: boolean }) => void) {
        if (typeof fn !== 'function') throw new TypeError('SK.data.subscribe(fn): fn required');
        subs.add(fn);
        if (value !== null) {
          try { fn(value, { name, topic, replay: true }); }
          catch (e: any) { diag?.warn(`data.subscribe ${name}: ${e?.message || e}`); }
        }
        return () => subs.delete(fn);
      },
      set(next: T) {
        value = next;
        bus?.emit(topic, next);
        for (const fn of [...subs]) {
          try { fn(next, { name, topic }); }
          catch (e: any) { diag?.warn(`data.listener ${name}: ${e?.message || e}`); }
        }
        return next;
      },
    };
    providers.set(name, rec);
    if (typeof provider.push === 'function') {
      provider.push((v) => rec.set(v));
    }
    return rec;
  }

  function get(name: string) { return providers.get(name) || null; }
  function has(name: string) { return providers.has(name); }
  function names() { return [...providers.keys()]; }

  async function wait(name: string) {
    const p = providers.get(name);
    if (!p) return null;
    try { await p.ready; } catch (e: any) { diag?.warn(`data.ready ${name}: ${e?.message || e}`); }
    return p;
  }

  return { register, get, has, names, wait };
}
