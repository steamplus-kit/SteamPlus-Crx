// Pure module theme metadata, group aggregation, search filtering, and author attribution.
import type { AuthorSummary, ModuleEntry, ModuleGroupView, Registry } from './types.ts';

export const EXTERNAL_MODULES = Object.freeze(['psplus', 'tidy', 'keyscan'] as const);

export const MODULE_THEME: Record<string, { c1: string; c2: string; en: string }> = {
  libview:      { c1: '#38bdf8', c2: '#0ea5e9', en: 'Library Analytics' },
  family:       { c1: '#f472b6', c2: '#ec4899', en: 'Family Library' },
  wishlist:     { c1: '#a78bfa', c2: '#8b5cf6', en: 'Wishlist Sidebar' },
  wishlisthelper: { c1: '#818cf8', c2: '#6366f1', en: 'Wishlist Helper' },
  tagfilter:    { c1: '#2dd4bf', c2: '#14b8a6', en: 'Tag Filter' },
  account:      { c1: '#34d399', c2: '#10b981', en: 'Licenses & Spending' },
  registerkey:  { c1: '#fbbf24', c2: '#f59e0b', en: 'Key Activation' },
  cart:         { c1: '#fb923c', c2: '#f97316', en: 'Cart Enhanced' },
  market:       { c1: '#4ade80', c2: '#22c55e', en: 'Market Enhanced' },
  listings:     { c1: '#22d3ee', c2: '#06b6d4', en: 'Listings Group' },
  badges:       { c1: '#fcd34d', c2: '#f59e0b', en: 'Badge Card View' },
  profile:      { c1: '#60a5fa', c2: '#3b82f6', en: 'Profile Beautifier' },
  friend:       { c1: '#4ade80', c2: '#16a34a', en: 'Friend Manager' },
  activity:     { c1: '#fb7185', c2: '#e11d48', en: 'Activity & Social Hub' },
  workshop:     { c1: '#fb923c', c2: '#ea580c', en: 'Workshop Enhanced' },
  points:       { c1: '#c084fc', c2: '#a855f7', en: 'Points Shop' },
  calendar:     { c1: '#7dd3fc', c2: '#0284c7', en: 'Personal Calendar' },
  replay:       { c1: '#fda4af', c2: '#f43f5e', en: 'Replay Dashboard' },
  review:       { c1: '#eab308', c2: '#ca8a04', en: 'Review Editor' },
  freelib:      { c1: '#86efac', c2: '#22c55e', en: 'Free Library' },
  ai:           { c1: '#d8b4fe', c2: '#38bdf8', en: 'Steam AI Agent' },
  steamdb:      { c1: '#60a5fa', c2: '#2563eb', en: 'SteamDB Enhanced' },
  nexusmods:    { c1: '#fb923c', c2: '#ea580c', en: 'Nexus Mods' },
  epic:         { c1: '#a5f3fc', c2: '#0891b2', en: 'Epic Enhanced' },
  ea:           { c1: '#f87171', c2: '#dc2626', en: 'EA Enhanced' },
  cloud:        { c1: '#7dd3fc', c2: '#0369a1', en: 'Cloud Save Downloader' },
  guide:        { c1: '#fde047', c2: '#ca8a04', en: 'Guide Editor' },
  showcase:     { c1: '#f0abfc', c2: '#c026d3', en: 'Showcase Uploader' },
  collection:   { c1: '#93c5fd', c2: '#1d4ed8', en: 'Collection Manager' },
  notes:        { c1: '#a5b4fc', c2: '#4338ca', en: 'Notes Manager' },
  inventory:    { c1: '#fdba74', c2: '#ea580c', en: 'Inventory Enhance' },
  sonkwo:       { c1: '#ff8a2b', c2: '#e85000', en: 'Sonkwo Enhanced' },
  psplus:       { c1: '#7dd3fc', c2: '#2563eb', en: 'PS Plus Overlay' },
  tidy:         { c1: '#a3e635', c2: '#4d7c0f', en: 'Steam Tidy' },
  keyscan:      { c1: '#fda4af', c2: '#be123c', en: 'KeyScanDumper' },
};

export function hexToRgb(hex: string): string {
  const h = String(hex || '#38bdf8').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((x) => x + x).join('') : h, 16);
  if (Number.isNaN(n)) return '56,189,248';
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}

export function iconBoxStyle(moduleId: string, px = 34): string {
  const t = MODULE_THEME[moduleId] || { c1: '#38bdf8', c2: '#0ea5e9' };
  const rgb = hexToRgb(t.c1);
  const radius = Math.max(7, Math.round(px * 0.3));
  return `width:${px}px;height:${px}px;border-radius:${radius}px;background:linear-gradient(135deg,rgba(${rgb},.24) 0%,rgba(${rgb},.07) 100%);border:1px solid rgba(${rgb},.32);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 3px 10px -4px rgba(${rgb},.45);`;
}

export function heroGlowStyle(moduleId: string): string {
  const t = MODULE_THEME[moduleId] || { c1: '#38bdf8', c2: '#0ea5e9' };
  const r1 = hexToRgb(t.c1), r2 = hexToRgb(t.c2);
  return `background:radial-gradient(480px 190px at 96% -20%, rgba(${r2},.18) 0%, rgba(${r1},.05) 45%, rgba(20,23,30,0) 75%), linear-gradient(180deg, rgba(24,28,36,.96), rgba(17,20,27,.96));border-color:rgba(${r1},.24);`;
}

export const GROUP_LABEL_KEY: Record<string, string> = {
  游戏库: 'ui.group.library',
  市场与商店: 'ui.group.market',
  入库与消费: 'ui.group.account',
  社区与社交: 'ui.group.social',
  'AI 助手': 'ui.group.ai',
  第三方站点: 'ui.group.thirdparty',
  其他: 'ui.group.other',
};

export function groupLabel(t: (k: string) => string, name: string): string {
  return GROUP_LABEL_KEY[name] ? t(GROUP_LABEL_KEY[name]) : name;
}

export function moduleGroupBuckets(registry: Registry): { name: string; modules: ModuleEntry[] }[] {
  const out: { name: string; modules: ModuleEntry[] }[] = [];
  for (const m of registry.modules) {
    const name = m.group || '其他';
    let b = out.find((x) => x.name === name);
    if (!b) { b = { name, modules: [] }; out.push(b); }
    b.modules.push(m);
  }
  return out;
}

export function moduleEnText(id: string, name: string): string {
  const theme = MODULE_THEME[id];
  const en = theme && theme.en ? theme.en : '';
  return en && en !== name ? en : '';
}

export function filterSettingsGroups(
  groups: ModuleGroupView[],
  query: string,
  t?: (k: string) => string,
): ModuleGroupView[] {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return groups;
  const out: ModuleGroupView[] = [];
  for (const g of groups) {
    const desc = typeof t === 'function' ? t(`ui.mdesc.${g.id}`) : '';
    const selfText = `${g.name} ${g.id} ${moduleEnText(g.id, g.name)} ${desc} ${(g.authors || []).join(' ')}`.toLowerCase();
    if (selfText.includes(q)) { out.push(g); continue; }
    const fs = g.features.filter((f) => `${f.name} ${f.desc} ${f.id} ${(f.authors || []).join(' ')}`.toLowerCase().includes(q));
    if (fs.length) out.push({ ...g, features: fs, matchCount: fs.length });
  }
  return out;
}

/** Joint author badge label: single -> "@Name", multi -> "@A · @B" (never drops co-authors). */
export function formatAuthors(authors: readonly string[] = []): string {
  return (authors || []).filter(Boolean).map((a) => '@' + a).join(' · ');
}

export function aggregateAuthors(registry: Registry): AuthorSummary[] {
  const map = new Map<string, { author: string; features: number; modules: Set<string>; licenses: Set<string> }>();
  for (const f of registry.features) {
    for (const a of f.authors || []) {
      if (!map.has(a)) map.set(a, { author: a, features: 0, modules: new Set(), licenses: new Set() });
      const rec = map.get(a)!;
      rec.features += 1;
      rec.modules.add(f.module);
      rec.licenses.add(f.license);
    }
  }
  return [...map.values()]
    .map((r) => ({ author: r.author, features: r.features, modules: [...r.modules], license: [...r.licenses].join(' / ') }))
    .sort((a, b) => b.features - a.features);
}

