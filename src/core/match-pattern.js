// Chrome match pattern 匹配（纯函数）：用于在 core/background 计算「某 URL 会命中哪些链」。

/** 把单条 Chrome match pattern 转为 RegExp（支持 scheme://host/path 与 <all_urls>） */
export function matchPatternToRegExp(pattern) {
  if (!pattern || typeof pattern !== 'string') return /$a/;
  if (pattern === '<all_urls>') return /^https?:\/\//i;
  const m = /^([^:]+):\/\/([^/]+)(\/.*)$/.exec(pattern);
  if (!m) return /$a/;
  let scheme = m[1];
  const host = m[2];
  const path = m[3];
  const schemePart = scheme === '*' ? 'https?' : scheme.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
  let hostPart;
  if (host === '*') hostPart = '[^/]+';
  else if (host.startsWith('*.')) {
    const rest = host.slice(2).replace(/[.+?^${}()|[\]\\]/g, '\\$&');
    hostPart = `(?:[^/]+\\.)*${rest}`;
  } else {
    hostPart = host.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
  }
  const pathPart = path
    .split('*')
    .map((seg) => seg.replace(/[.+?^${}()|[\]\\]/g, '\\$&'))
    .join('.*');
  return new RegExp(`^${schemePart}://${hostPart}${pathPart}$`, 'i');
}

const cache = new Map();

/** 判断 url 是否命中 patterns（可选 excludePatterns） */
export function urlMatches(url, patterns = [], excludePatterns = []) {
  if (!url || typeof url !== 'string' || !/^https?:\/\//i.test(url)) return false;
  const hit = (p) => {
    let re = cache.get(p);
    if (!re) { re = matchPatternToRegExp(p); cache.set(p, re); }
    return re.test(url);
  };
  for (const ex of excludePatterns || []) if (hit(ex)) return false;
  for (const p of patterns || []) if (hit(p)) return true;
  return false;
}
