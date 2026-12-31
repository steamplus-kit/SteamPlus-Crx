// Page matching rules mapping URLs to page IDs and domains, with prefixed extension-pack rules.
import type { DomainId, PageRule, PublicPageView, Registry } from './types.ts';

const PACK_ID = /^[a-z0-9][a-z0-9-]*:[a-z0-9._-]+$/i;

interface CompiledPageRule extends PageRule {
  compiled: RegExp[];
  builtin: boolean;
}

function compile(rule: Partial<PageRule> & { id: string }): RegExp[] {
  const match = rule.match || [];
  if (!Array.isArray(match) || !match.length) throw new TypeError(`page rule ${rule.id}: match[] required`);
  return match.map((s) => (s instanceof RegExp ? s : new RegExp(s)));
}

function publicView(rule: CompiledPageRule): PublicPageView {
  return {
    id: rule.id,
    domain: rule.domain,
    patterns: rule.patterns || [],
    fallback: Boolean(rule.fallback),
    builtin: Boolean(rule.builtin),
  };
}

export interface PagesInstance {
  match(url: string | null | undefined): PublicPageView | null;
  byId(id: string): CompiledPageRule | null;
  byDomain(domain: DomainId): PublicPageView[];
  add(rule: Partial<PageRule> & { id: string }, opts?: { pack?: string }): PublicPageView;
  domainOf(pageId: string): DomainId | null;
  readonly size: number;
}

export function createPages(registry: Registry): PagesInstance {
  const list: CompiledPageRule[] = [];
  const seen = new Set<string>();

  for (const p of registry.pages || []) {
    const compiled = compile(p);
    list.push({ ...p, compiled, builtin: true });
    seen.add(p.id);
  }

  function match(url: string | null | undefined): PublicPageView | null {
    if (!url) return null;
    let clean = String(url);
    try { clean = new URL(clean).href; } catch (_) { /* keep original string */ }
    for (const r of list) {
      if (r.compiled.some((re) => re.test(clean))) return publicView(r);
    }
    return null;
  }

  function byId(id: string): CompiledPageRule | null {
    return list.find((r) => r.id === id) || null;
  }

  function byDomain(domain: DomainId): PublicPageView[] {
    return list.filter((r) => r.domain === domain).map(publicView);
  }

  function add(rule: Partial<PageRule> & { id: string }, { pack }: { pack?: string } = {}): PublicPageView {
    if (!rule || typeof rule.id !== 'string') throw new TypeError('SK.pages.add: rule.id required');
    if (seen.has(rule.id)) throw new Error(`SK.pages.add: duplicate page id ${rule.id}`);
    const prefixed = pack ? rule.id.startsWith(pack + ':') : PACK_ID.test(rule.id);
    if (!prefixed) throw new Error(`SK.pages.add: extension page id must be prefixed (${rule.id})`);
    const compiled = compile(rule);
    const entry: CompiledPageRule = {
      id: rule.id,
      domain: rule.domain || 'tools',
      match: rule.match || [],
      patterns: rule.patterns || [],
      fallback: Boolean(rule.fallback),
      compiled,
      builtin: false,
    };
    list.push(entry);
    seen.add(rule.id);
    return publicView(entry);
  }

  function domainOf(pageId: string): DomainId | null {
    const r = byId(pageId);
    return r ? r.domain : null;
  }

  return { match, byId, byDomain, add, domainOf, get size() { return list.length; } };
}
