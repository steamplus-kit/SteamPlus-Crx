// Platform adapter for the local manual-install update channel configuration and cached state.

const STORAGE_KEY = 'sp.local.update';

export interface LocalChannelConfigData {
  channel?: string;
  feed?: string;
  download?: string;
  help?: string;
  site?: string;
}

export async function readLocalChannelConfig(
  api: any = (globalThis as any).chrome,
  fetchImpl: typeof fetch = globalThis.fetch,
): Promise<LocalChannelConfigData | null> {
  try {
    const rt = api && api.runtime;
    if (!rt || typeof rt.getURL !== 'function') return null;
    const res = await fetchImpl(rt.getURL('local-update.json'), { cache: 'no-store' });
    if (!res || !res.ok) return null;
    const data = (await res.json()) as LocalChannelConfigData;
    return data && data.channel ? data : null;
  } catch (_) {
    return null;
  }
}

export function createUpdateStorage(api: any = (globalThis as any).chrome) {
  const store = api && api.storage && api.storage.local;
  return {
    async load(): Promise<Record<string, any> | null> {
      if (!store || typeof store.get !== 'function') return null;
      try {
        const d = await store.get({ [STORAGE_KEY]: null });
        return d ? d[STORAGE_KEY] || null : null;
      } catch (_) {
        return null;
      }
    },
    async save(state: any): Promise<void> {
      if (!store || typeof store.set !== 'function') return;
      try {
        await store.set({ [STORAGE_KEY]: state });
      } catch (_) { /* storage may be full or unavailable */ }
    },
  };
}
