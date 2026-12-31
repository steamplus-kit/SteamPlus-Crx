// Pure list and page view builders shared by the popup and settings pages.
import { isReloadFeature, effectOf } from './effect-policy.ts';
import type { FlagsInstance } from './flags.ts';
import type {
  DomainId,
  FeatureEntry,
  FeatureRowView,
  FeatureRuntimeState,
  ModuleGroupView,
  ModuleSwitchState,
  PageOverviewItem,
  PageView,
  Registry,
} from './types.ts';

export interface GateLike {
  stateOf(id: string): FeatureRuntimeState;
  getMeta?(id: string): Record<string, unknown>;
  counts?(pageId: string | null | undefined): unknown;
}

export function featureRow(
  f: FeatureEntry,
  flags: FlagsInstance,
  gate?: GateLike | null,
  t?: (k: string, vars?: Record<string, unknown>) => string,
): FeatureRowView {
  const on = flags.isOn(f.id);
  const gs: FeatureRuntimeState = gate ? gate.stateOf(f.id) : 'armed';
  const state: FeatureRuntimeState = gs === 'pending' ? 'pending' : (!on ? 'off' : gs);
  return {
    id: f.id,
    name: typeof t === 'function' ? t(`feature.${f.id}.name`) : f.name,
    desc: typeof t === 'function' ? t(`feature.${f.id}.desc`) : (f.desc || ''),
    module: f.module,
    authors: f.authors || [],
    license: f.license,
    load: f.load,
    split: f.split,
    risk: f.risk || 'normal',
    reload: isReloadFeature(f.id),
    effect: effectOf(f.id),
    on,
    state,
    error: '',
  };
}

export function buildGroups({
  registry,
  flags,
  gate,
  features,
  t,
}: {
  registry: Registry;
  flags: FlagsInstance;
  gate?: GateLike | null;
  features?: FeatureEntry[];
  t?: (k: string, vars?: Record<string, unknown>) => string;
}): ModuleGroupView[] {
  const list = features || registry.features;
  const groups: ModuleGroupView[] = [];
  for (const m of registry.modules) {
    const fs = list.filter((f) => f.module === m.id);
    if (!fs.length) continue;
    const onCount = fs.filter((f) => flags.isOn(f.id)).length;
    groups.push({
      id: m.id,
      name: typeof t === 'function' ? t(`module.${m.id}.name`) : m.name,
      group: m.group || '',
      authors: m.authors || [],
      source: m.source,
      sourceUrl: m.sourceUrl || '',
      state: flags.moduleState(m.id),
      onCount,
      total: fs.length,
      features: fs.map((f) => featureRow(f, flags, gate, t)),
    });
  }
  return groups;
}

export function buildPageView({
  registry,
  flags,
  gate,
  pageId,
  t,
}: {
  registry: Registry;
  flags: FlagsInstance;
  gate?: GateLike | null;
  pageId: string | null | undefined;
  t?: (k: string, vars?: Record<string, unknown>) => string;
}): PageView {
  const page = pageId ? (registry.pages.find((p) => p.id === pageId) || null) : null;
  const unmatched = !page;
  const features = page ? registry.features.filter((f) => f.pages.includes(page.id)) : registry.features;
  const groups = buildGroups({ registry, flags, gate, features, t });
  const enabled = features.filter((f) => flags.isOn(f.id)).length;
  const loaded = gate ? features.filter((f) => flags.isOn(f.id) && gate.stateOf(f.id) === 'loaded').length : 0;
  const pageName = page ? (t ? t(`page.${page.id}.name`) : page.id) : (t ? t('ui.popup.allFeatures') : 'All');
  return {
    page: page ? { id: page.id, domain: page.domain, name: pageName } : null,
    pageName,
    groups,
    enabled,
    loaded,
    total: features.length,
    unmatched,
  };
}

export function buildAllView(opts: {
  registry: Registry;
  flags: FlagsInstance;
  gate?: GateLike | null;
  t?: (k: string, vars?: Record<string, unknown>) => string;
}): PageView {
  return buildPageView({ ...opts, pageId: null });
}

export function buildPagesOverview({
  registry,
  flags,
  t,
}: {
  registry: Registry;
  flags: FlagsInstance;
  t?: (k: string, vars?: Record<string, unknown>) => string;
}): PageOverviewItem[] {
  const order: DomainId[] = ['store', 'community', 'tools'];
  const out: (PageOverviewItem & { order: number })[] = [];
  for (const p of registry.pages) {
    const fs = registry.features.filter((f) => f.pages.includes(p.id));
    if (!fs.length) continue;
    out.push({
      id: p.id,
      name: t ? t(`page.${p.id}.name`) : p.id,
      domain: p.domain,
      enabled: fs.filter((f) => flags.isOn(f.id)).length,
      total: fs.length,
      modules: [...new Set(fs.map((f) => f.module))],
      order: order.indexOf(p.domain),
    });
  }
  out.sort((a, b) => (a.order === b.order ? 0 : a.order - b.order));
  return out.map(({ order: _order, ...rest }) => rest);
}

export function filterGroups(groups: ModuleGroupView[], query: string): ModuleGroupView[] {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return groups;
  const out: ModuleGroupView[] = [];
  for (const g of groups) {
    if (`${g.name} ${g.id}`.toLowerCase().includes(q)) { out.push(g); continue; }
    const fs = g.features.filter((f) => `${f.name} ${f.desc} ${f.id}`.toLowerCase().includes(q));
    if (fs.length) out.push({ ...g, features: fs, onCount: fs.filter((f) => f.on).length, total: fs.length });
  }
  return out;
}

export function moduleStateKey(state: ModuleSwitchState): string {
  return state === 'on' ? 'ui.module.totalOn' : state === 'off' ? 'ui.module.totalOff' : 'ui.module.partial';
}

export function stateKey(state?: string): string {
  return `ui.state.${state || 'off'}`;
}

export function toggleCollapsed(collapsed: readonly string[] | null | undefined, moduleId: string): string[] {
  const set = new Set(collapsed || []);
  if (set.has(moduleId)) set.delete(moduleId); else set.add(moduleId);
  return [...set];
}

export function isCollapsed(collapsed: readonly string[] | null | undefined, moduleId: string): boolean {
  return Array.isArray(collapsed) && collapsed.includes(moduleId);
}
