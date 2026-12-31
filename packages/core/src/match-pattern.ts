// Pure Chrome match-pattern compiler and URL matcher.

export function matchPatternToRegExp(pattern: string): RegExp {
  if (!pattern || typeof pattern !== 'string') return /$a/;
  if (pattern === '<all_urls>') return /^https?:\/\//i;
  const m = /^([^:]+):\/\/([^/]+)(\/.*)$/.exec(pattern);
  if (!m) return /$a/;
  const scheme = m[1] || '*';
  const host = m[2] || '*';
  const path = m[3] || '/*';
  const schemePart = scheme === '*' ? 'https?' : scheme.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
  let hostPart: string;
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

const cache = new Map<string, RegExp>();

export function urlMatches(url: string, patterns: readonly string[] = [], excludePatterns: readonly string[] = []): boolean {
  if (!url || typeof url !== 'string' || !/^https?:\/\//i.test(url)) return false;
  const hit = (p: string) => {
    let re = cache.get(p);
    if (!re) { re = matchPatternToRegExp(p); cache.set(p, re); }
    return re.test(url);
  };
  for (const ex of excludePatterns || []) if (hit(ex)) return false;
  for (const p of patterns || []) if (hit(p)) return true;
  return false;
}
