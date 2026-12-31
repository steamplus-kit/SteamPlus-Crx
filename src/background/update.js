/* HUB-ONLY: 自更新检查（仅 hub 渠道构建携带；Edge / 商店构建由 build/edge.mjs 物理剔除） */
import { VERSION } from '../core/version.js';

export const UPDATE_FEED = 'https://hub.leansoftx.com/steamkit/update.json';

function compare(a, b) {
  const pa = String(a).split('.').map(Number), pb = String(b).split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i += 1) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d) return d;
  }
  return 0;
}

/** 只读检查：返回 {hasUpdate, latest, url}；不自动安装 */
export async function checkUpdate({ feed = UPDATE_FEED, fetchImpl = globalThis.fetch, current = VERSION } = {}) {
  if (typeof fetchImpl !== 'function') return { hasUpdate: false, reason: 'fetch unavailable' };
  try {
    const res = await fetchImpl(feed, { cache: 'no-store' });
    if (!res || !res.ok) return { hasUpdate: false, reason: `http ${res ? res.status : 0}` };
    const data = await res.json();
    const latest = data.version || data.latest || '';
    return { hasUpdate: !!latest && compare(latest, current) > 0, latest, url: data.url || '', notes: data.notes || '' };
  } catch (e) { return { hasUpdate: false, reason: e.message }; }
}