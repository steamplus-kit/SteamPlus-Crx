// Read-only update feed check (preserved per ARCHITECTURE.md#open-questions; not wired until release channel is chosen).
import { VERSION } from '@steamplus/core';

export const UPDATE_FEED = 'https://hub.leansoftx.com/steamkit/update.json';

export interface UpdateCheckOptions {
  feed?: string;
  fetchImpl?: typeof fetch;
  current?: string;
}

export interface UpdateCheckResult {
  hasUpdate: boolean;
  latest?: string;
  url?: string;
  notes?: string;
  reason?: string;
}

function compare(a: string, b: string): number {
  const pa = String(a).split('.').map(Number);
  const pb = String(b).split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i += 1) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d) return d;
  }
  return 0;
}

export async function checkUpdate({
  feed = UPDATE_FEED,
  fetchImpl = globalThis.fetch,
  current = VERSION,
}: UpdateCheckOptions = {}): Promise<UpdateCheckResult> {
  if (typeof fetchImpl !== 'function') return { hasUpdate: false, reason: 'fetch unavailable' };
  try {
    const res = await fetchImpl(feed, { cache: 'no-store' });
    if (!res || !res.ok) return { hasUpdate: false, reason: `http ${res ? res.status : 0}` };
    const data = (await res.json()) as { version?: string; latest?: string; url?: string; notes?: string };
    const latest = data.version || data.latest || '';
    return {
      hasUpdate: Boolean(latest) && compare(latest, current) > 0,
      latest,
      url: data.url || '',
      notes: data.notes || '',
    };
  } catch (e: any) {
    return { hasUpdate: false, reason: String(e?.message || e) };
  }
}
