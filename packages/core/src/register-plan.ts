// Pure registration planner for page-scoped content scripts.
import type { FlagsInstance } from './flags.ts';
import type { Registry } from './types.ts';

export function modulesForPage(registry: Registry, flags: FlagsInstance, pageId: string): string[] {
  const mods: string[] = [];
  for (const f of registry.features) {
    if (!f.pages.includes(pageId) || !flags.isOn(f.id)) continue;
    if (!mods.includes(f.module)) mods.push(f.module);
  }
  return mods;
}

export interface RegistrationPlanOpts {
  coreJs?: string[];
  moduleJs?: (moduleId: string) => string | string[];
}

export function planRegistrations(
  registry: Registry,
  flags: FlagsInstance,
  { coreJs = [], moduleJs = (id) => `modules/${id}/bundle.js` }: RegistrationPlanOpts = {},
) {
  const out = [];
  for (const p of registry.pages) {
    const modules = modulesForPage(registry, flags, p.id);
    if (!modules.length) continue;
    const files = [...coreJs];
    for (const m of modules) {
      const f = moduleJs(m);
      if (Array.isArray(f)) files.push(...f);
      else if (f) files.push(f);
    }
    out.push({
      id: `sk-page-${p.id}`,
      page: p.id,
      domain: p.domain,
      patterns: p.patterns && p.patterns.length ? p.patterns : [],
      js: files,
      modules,
    });
  }
  return out;
}

export function planForUrl(registry: Registry, flags: FlagsInstance, url: string, opts?: RegistrationPlanOpts) {
  const rule = registry.pages.find((p) => (p.match || []).some((s) => {
    try { return (s instanceof RegExp ? s : new RegExp(s)).test(url); } catch (_) { return false; }
  }));
  if (!rule) return null;
  return planRegistrations(registry, flags, opts).find((x) => x.page === rule.id) || null;
}
