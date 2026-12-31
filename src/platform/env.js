// 运行环境探测（唯一读 navigator/userAgent 的地方）
export function getEnv(g = globalThis) {
  const nav = g.navigator || {};
  const ua = String(nav.userAgent || '');
  const isEdge = /\bEdg\//.test(ua);
  const m = /(?:Chrome|Edg)\/(\d+)/.exec(ua);
  const api = g.chrome;
  const hasRuntime = !!(api && api.runtime && api.runtime.id);
  let manifestVersion = 0;
  try { manifestVersion = hasRuntime && api.runtime.getManifest ? api.runtime.getManifest().manifest_version : 0; } catch (_) { /* 非扩展上下文 */ }
  return {
    browser: isEdge ? 'edge' : 'chrome',
    ua,
    chromeVersion: m ? Number(m[1]) : 0,
    manifestVersion,
    hasChrome: hasRuntime,
    isStoreBuild: g.__SK_STORE_BUILD__ === true,
    minimumSupported: 111,
  };
}

export function isSupported(env) { return !env.chromeVersion || env.chromeVersion >= env.minimumSupported; }