// Local manual-install update feed checker. Store packages omit local-update.json and never check.
import { VERSION } from '@steamplus/core';

// Intentionally empty: no feed server address is baked into source. The local package
// build writes the real feed URL into local-update.json from SP_UPDATE_FEED_URL.
export const DEFAULT_LOCAL_FEED = '';
export const LOCAL_ASSET_NAME = 'SteamPlus-local.zip';
export const LOCAL_CHANNEL_ID = 'steamplus-local';
export const LOCAL_UPDATE_STORAGE_KEY = 'sp.local.update';
export const LOCAL_UPDATE_MIN_INTERVAL_MS = 6 * 60 * 60 * 1000;
export const LOCAL_UPDATE_BOOT_DELAY_MS = 8000;

export const LOCAL_UPDATE_MSG = Object.freeze({
  GET: 'SP_LOCAL_UPDATE_GET',
  CHECK: 'SP_LOCAL_UPDATE_CHECK',
  CHANGED: 'SP_LOCAL_UPDATE_CHANGED',
});

export interface LocalChannelConfig {
  channel?: string;
  feed?: string;
  download?: string;
  help?: string;
  site?: string;
}

export interface UpdateCheckOptions {
  feed?: string;
  fetchImpl?: typeof fetch;
  current?: string;
  downloadBase?: string;
  assetName?: string;
}

export interface UpdateCheckResult {
  hasUpdate: boolean;
  latest?: string;
  url?: string;
  notes?: string;
  publishedAt?: string;
  reason?: string;
}

export interface LocalUpdateState {
  supported: boolean;
  status: 'disabled' | 'idle' | 'latest' | 'update' | 'error';
  current: string;
  latest: string;
  url: string;
  notes: string;
  publishedAt: string;
  help: string;
  checkedAt: number;
  error: string;
  notifiedVersion: string;
}

export const DISABLED_UPDATE_STATE: LocalUpdateState = {
  supported: false,
  status: 'disabled',
  current: VERSION,
  latest: '',
  url: '',
  notes: '',
  publishedAt: '',
  help: '',
  checkedAt: 0,
  error: '',
  notifiedVersion: '',
};

function versionParts(v: string): number[] | null {
  const t = String(v || '').trim().replace(/^v/i, '').split('-')[0] || '';
  if (!/^\d+(\.\d+)*$/.test(t)) return null;
  return t.split('.').map(Number);
}

export function compareVersions(a: string, b: string): number {
  const pa = versionParts(a);
  const pb = versionParts(b);
  if (!pa || !pb) return 0;
  for (let i = 0; i < Math.max(pa.length, pb.length); i += 1) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d) return d > 0 ? 1 : -1;
  }
  return 0;
}

export function resolveDownloadUrl(feed: string, version: string, downloadBase?: string, assetName = LOCAL_ASSET_NAME): string {
  if (downloadBase && /^https:\/\//i.test(downloadBase)) {
    return `${downloadBase}${downloadBase.includes('?') ? '&' : '?'}v=${encodeURIComponent(version)}`;
  }
  const base = String(feed || '').replace(/\/latest\.json(?:\?.*)?$/i, '').replace(/\/+$/, '');
  if (!/^https:\/\//i.test(base)) return '';
  return `${base}/download/${encodeURIComponent(assetName)}?v=${encodeURIComponent(version)}`;
}

export async function checkUpdate({
  feed = DEFAULT_LOCAL_FEED,
  fetchImpl = globalThis.fetch,
  current = VERSION,
  downloadBase,
  assetName = LOCAL_ASSET_NAME,
}: UpdateCheckOptions = {}): Promise<UpdateCheckResult> {
  if (typeof fetchImpl !== 'function') return { hasUpdate: false, reason: 'fetch unavailable' };
  try {
    const res = await fetchImpl(feed, { cache: 'no-store', credentials: 'omit' } as RequestInit);
    if (!res || !res.ok) return { hasUpdate: false, reason: `http ${res ? res.status : 0}` };
    const data = (await res.json()) as {
      version?: string;
      latest?: string;
      url?: string;
      notes?: string;
      publishedAt?: string;
      assets?: Record<string, { url?: string }>;
    };
    const latest = data.version || data.latest || '';
    const assetUrl = data.assets && data.assets[assetName] && data.assets[assetName].url;
    const downloadUrl = downloadBase
      ? resolveDownloadUrl(feed, latest, downloadBase, assetName)
      : assetUrl
        ? new URL(assetUrl, feed).href + (assetUrl.includes('?') ? '&' : '?') + `v=${encodeURIComponent(latest)}`
        : resolveDownloadUrl(feed, latest, undefined, assetName);
    return {
      hasUpdate: Boolean(latest) && compareVersions(latest, current) > 0,
      latest,
      url: data.url || downloadUrl,
      notes: data.notes || '',
      publishedAt: data.publishedAt || '',
    };
  } catch (e: any) {
    return { hasUpdate: false, reason: String(e?.message || e) };
  }
}

export interface UpdateStorage {
  load(): Promise<Partial<LocalUpdateState> | null>;
  save(state: LocalUpdateState): Promise<void>;
}

export interface LocalUpdateControllerDeps {
  config: LocalChannelConfig | null;
  current?: string;
  storage: UpdateStorage;
  fetchImpl?: typeof fetch;
  now?: () => number;
  minInterval?: number;
  onChange?: (state: LocalUpdateState) => void;
  notify?: (state: LocalUpdateState) => void;
}

export function createLocalUpdateController({
  config,
  current = VERSION,
  storage,
  fetchImpl,
  now = () => Date.now(),
  minInterval = LOCAL_UPDATE_MIN_INTERVAL_MS,
  onChange,
  notify,
}: LocalUpdateControllerDeps) {
  const valid = Boolean(
    config &&
    config.channel === LOCAL_CHANNEL_ID &&
    typeof config.feed === 'string' &&
    config.feed.startsWith('https://'),
  );
  const feed = valid ? config!.feed! : DEFAULT_LOCAL_FEED;
  const help = valid && config!.help ? String(config!.help) : '';
  const downloadBase = valid && config!.download ? String(config!.download) : undefined;
  let inflight: Promise<LocalUpdateState> | null = null;
  let mem: LocalUpdateState = {
    ...DISABLED_UPDATE_STATE,
    supported: valid,
    status: valid ? 'idle' : 'disabled',
    current,
    help,
  };

  async function getState(): Promise<LocalUpdateState> {
    if (!valid) return { ...DISABLED_UPDATE_STATE };
    const saved = await storage.load();
    if (saved && typeof saved === 'object') {
      mem = { ...mem, ...saved, supported: true, current };
      if (saved.url && saved.latest) {
        mem.url = resolveDownloadUrl(feed, saved.latest, downloadBase) || saved.url;
      }
    }
    return { ...mem };
  }

  async function check(force = false): Promise<LocalUpdateState> {
    if (!valid) return { ...DISABLED_UPDATE_STATE };
    if (inflight) return inflight;
    inflight = (async () => {
      const prev = await getState();
      const ts = now();
      if (!force && prev.checkedAt && ts - prev.checkedAt < minInterval) return prev;
      const r = await checkUpdate({ feed, fetchImpl, current, downloadBase });
      const next: LocalUpdateState = {
        ...prev,
        supported: true,
        current,
        checkedAt: ts,
        error: r.reason || '',
        status: r.reason ? 'error' : r.hasUpdate ? 'update' : 'latest',
        latest: r.reason ? prev.latest : (r.latest || ''),
        url: r.reason ? prev.url : (r.hasUpdate ? (r.url || '') : ''),
        notes: r.reason ? prev.notes : (r.notes || ''),
        publishedAt: r.reason ? prev.publishedAt : (r.publishedAt || ''),
      };
      if (next.status === 'update' && next.latest !== prev.notifiedVersion) {
        next.notifiedVersion = next.latest;
        if (notify) {
          try { notify(next); } catch (_) { /* best effort */ }
        }
      }
      mem = next;
      await storage.save(next);
      if (onChange) onChange({ ...next });
      return { ...next };
    })();
    try {
      return await inflight;
    } finally {
      inflight = null;
    }
  }

  return { supported: valid, getState, check };
}
