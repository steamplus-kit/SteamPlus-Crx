// Pure bridge metadata derived from the registry and chain plan.
import { REGISTRY } from './registry.generated.ts';
import { PACK_FEATURES } from './chains.ts';
import { FEATURE_EFFECT } from './effect-policy.ts';
import { FAB_SPECS } from './fab-specs.ts';
import { HIDE } from './hide-selectors.ts';
import type { Registry } from './types.ts';

export function createBridgeMeta(registry: Registry = REGISTRY) {
  const hideMap: Record<string, string[]> = {};
  const defaults: Record<string, boolean> = {};
  for (const f of registry.features) {
    hideMap[f.id] = (HIDE[f.id] || []).slice();
    defaults[f.id] = f.default !== false;
  }
  const moduleFeatures: Record<string, string[]> = {};
  for (const m of registry.modules) {
    moduleFeatures[m.id] = registry.features.filter((f) => f.module === m.id).map((f) => f.id);
  }
  return {
    HIDE_MAP: hideMap,
    PACK_FEATURES,
    MODULE_FEATURES: moduleFeatures,
    DEFAULTS: defaults,
    EFFECT_MODES: FEATURE_EFFECT,
    FAB_SPECS,
  };
}
