// 页面规则：URL → pageId / domain。数据源为 registry.pages（不可运行期改内置规则）。
// 扩展包可 SK.pages.add(rule)：id 必须带 "<pack>:" 前缀，避免与内置 25 条冲突。

const PACK_ID = /^[a-z0-9][a-z0-9-]*:[a-z0-9._-]+$/i;

function compile(rule) {
  const match = rule.match || [];
  if (!Array.isArray(match) || !match.length) throw new TypeError(`page rule ${rule.id}: match[] required`);
  return match.map((s) => (s instanceof RegExp ? s : new RegExp(s)));
}

function publicView(rule) {
  return { id: rule.id, domain: rule.domain, patterns: rule.patterns || [], fallback: !!rule.fallback, builtin: !!rule.builtin };
}

export function createPages(registry) {
  const list = [];
  const seen = new Set();

  for (const p of registry.pages || []) {
    const compiled = compile(p);
    list.push({ ...p, compiled, builtin: true });
    seen.add(p.id);
  }

  function match(url) {
    if (!url) return null;
    let clean = String(url);
    try { clean = new URL(clean).href; } catch (_) { /* 保留原串 */ }
    for (const r of list) {
      if (r.compiled.some((re) => re.test(clean))) return publicView(r);
    }
    return null;
  }

  function byId(id) { return list.find((r) => r.id === id) || null; }

  function byDomain(domain) { return list.filter((r) => r.domain === domain).map(publicView); }

  function add(rule, { pack } = {}) {
    if (!rule || typeof rule.id !== 'string') throw new TypeError('SK.pages.add: rule.id required');
    if (seen.has(rule.id)) throw new Error(`SK.pages.add: duplicate page id ${rule.id}`);
    const prefixed = pack ? rule.id.startsWith(pack + ':') : PACK_ID.test(rule.id);
    if (!prefixed) throw new Error(`SK.pages.add: extension page id must be prefixed (${rule.id})`);
    const compiled = compile(rule);
    list.push({ id: rule.id, domain: rule.domain || 'tools', patterns: rule.patterns || [], fallback: !!rule.fallback, compiled, builtin: false });
    seen.add(rule.id);
    return publicView(list[list.length - 1]);
  }

  /** 某页面应关注的域（页面本身 + 回落到 tools） */
  function domainOf(pageId) {
    const r = byId(pageId);
    return r ? r.domain : null;
  }

  return { match, byId, byDomain, add, domainOf, get size() { return list.length; } };
}