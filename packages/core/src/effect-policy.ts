// Feature switch effect policy: live (immediate) vs reload (pending until page reload).
import type { FeatureEffect, FeatureRuntimeState } from './types.ts';

export const EFFECT_LIVE: FeatureEffect = 'live';
export const EFFECT_RELOAD: FeatureEffect = 'reload';

export const RELOAD_FEATURES = Object.freeze([
  'activity.filter',
  'activity.waterfall',
  'activity.lightbox',
  'badges.grid',
] as const);

const RELOAD_SET = new Set<string>(RELOAD_FEATURES);

export function isReloadFeature(id: string): boolean {
  return RELOAD_SET.has(id);
}

export function effectOf(id: string): FeatureEffect {
  return RELOAD_SET.has(id) ? EFFECT_RELOAD : EFFECT_LIVE;
}

export const FEATURE_EFFECT: Readonly<Record<string, 'reload'>> = Object.freeze(
  RELOAD_FEATURES.reduce<Record<string, 'reload'>>((m, id) => {
    m[id] = 'reload';
    return m;
  }, {}),
);

export function rowEffectState(
  id: string,
  on: boolean,
  baseState?: FeatureRuntimeState,
  bootMap?: Record<string, boolean> | null,
): FeatureRuntimeState {
  if (isReloadFeature(id) && bootMap && typeof bootMap === 'object' && Object.prototype.hasOwnProperty.call(bootMap, id)) {
    const bootOn = bootMap[id] !== false;
    if (Boolean(on) !== bootOn) return 'pending';
  }
  return on ? (baseState || 'armed') : 'off';
}

export function pendingIdsOf(
  ids: string[],
  isOn: (id: string) => boolean,
  bootMap?: Record<string, boolean> | null,
): string[] {
  if (!bootMap || typeof bootMap !== 'object' || typeof isOn !== 'function') return [];
  const out: string[] = [];
  for (const id of ids || []) {
    if (!isReloadFeature(id)) continue;
    if (!Object.prototype.hasOwnProperty.call(bootMap, id)) continue;
    if (Boolean(isOn(id)) !== (bootMap[id] !== false)) out.push(id);
  }
  return out;
}
