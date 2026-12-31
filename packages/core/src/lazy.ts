// Lazy-loading plan and on-demand feature request coordinator.
import { TOPICS, type Bus } from './bus.ts';
import type { Diag } from './diag.ts';
import type { FlagsInstance } from './flags.ts';
import type { Registry } from './types.ts';

export function planPage(registry: Registry, flags: FlagsInstance, pageId: string) {
  const out = {
    eager: [] as string[],
    idle: [] as string[],
    lazy: [] as string[],
    lazyModules: [] as string[],
    eagerModules: [] as string[],
    idleModules: [] as string[],
  };
  const seen = new Set<string>();
  for (const f of registry.features) {
    if (!f.pages.includes(pageId) || !flags.isOn(f.id) || seen.has(f.id)) continue;
    seen.add(f.id);
    if (f.load === 'lazy') {
      out.lazy.push(f.id);
      if (!out.lazyModules.includes(f.module)) out.lazyModules.push(f.module);
    } else if (f.load === 'idle') {
      out.idle.push(f.id);
      if (!out.idleModules.includes(f.module)) out.idleModules.push(f.module);
    } else {
      out.eager.push(f.id);
      if (!out.eagerModules.includes(f.module)) out.eagerModules.push(f.module);
    }
  }
  return out;
}

export function moduleEnabled(flags: FlagsInstance, moduleId: string): boolean {
  return flags.moduleState(moduleId) !== 'off';
}

export function createLazy({ bus, flags, diag }: { bus?: Bus | null; flags: FlagsInstance; diag?: Diag | null }) {
  const requested = new Set<string>();
  function request(moduleId: string, featureId: string): boolean {
    if (!flags.isOn(featureId)) {
      diag?.warn(`lazy request for disabled feature ${featureId}`, { feature: featureId });
      return false;
    }
    const key = `${moduleId}:${featureId}`;
    if (requested.has(key)) return false;
    requested.add(key);
    bus?.emit(TOPICS.LAZY_REQUEST, { module: moduleId, feature: featureId });
    return true;
  }
  function consume(moduleId: string, featureId: string) { requested.delete(`${moduleId}:${featureId}`); }
  function isRequested(moduleId: string, featureId: string) { return requested.has(`${moduleId}:${featureId}`); }
  return { request, consume, isRequested, get pending() { return [...requested]; } };
}
