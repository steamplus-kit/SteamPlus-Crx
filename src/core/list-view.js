// 设置中心的纯数据视图（弹窗 / 设置页共用）：registry(静态) → flags(状态) → pages(当前页过滤) → 分组视图。
// 不碰 DOM，Node 可直接测；渲染由 src/ui/ui-kit.js 负责。
import { isReloadFeature, effectOf } from './effect-policy.js';

/** 单个功能点在 UI 里的一行数据 */
export function featureRow(f, flags, gate, t) {
  const on = flags.isOn(f.id);
  const gs = gate ? gate.stateOf(f.id) : 'armed';
  const state = gs === 'pending' ? 'pending' : (!on ? 'off' : gs);
  return {
    id: f.id, name: typeof t === 'function' ? t(`feature.${f.id}.name`) : f.name,
    desc: typeof t === 'function' ? t(`feature.${f.id}.desc`) : (f.desc || ''), module: f.module,
    authors: f.authors || [], license: f.license, load: f.load, split: f.split,
    reload: isReloadFeature(f.id), effect: effectOf(f.id),
    on, state, error: (gate && gate.getMeta && state === 'error') ? (gate.counts ? '' : '') : '',
  };
}

/** 按模块分组（保持 registry.modules 顺序）；空模块不出现 */
export function buildGroups({ registry, flags, gate, features, t }) {
  const list = features || registry.features;
  const groups = [];
  for (const m of registry.modules) {
    const fs = list.filter((f) => f.module === m.id);
    if (!fs.length) continue;
    const onCount = fs.filter((f) => flags.isOn(f.id)).length;
    groups.push({
      id: m.id, name: typeof t === 'function' ? t(`module.${m.id}.name`) : m.name, group: m.group || '', authors: m.authors || [],
      state: flags.moduleState(m.id), // 'on' | 'off' | 'partial'
      onCount, total: fs.length,
      features: fs.map((f) => featureRow(f, flags, gate, t)),
    });
  }
  return groups;
}

/** 当前页面视图：{page, groups, enabled, loaded, total, unmatched}
 *  pageId 为空 / 未命中规则时回落到「全部功能点」视图（不相关页面也能看全部模块与开关）。 */
export function buildPageView({ registry, flags, gate, pageId, t }) {
  const page = pageId ? (registry.pages.find((p) => p.id === pageId) || null) : null;
  const unmatched = !page;
  const features = page ? registry.features.filter((f) => f.pages.includes(pageId)) : registry.features;
  const groups = buildGroups({ registry, flags, gate, features, t });
  const enabled = features.filter((f) => flags.isOn(f.id)).length;
  const loaded = gate ? features.filter((f) => flags.isOn(f.id) && gate.stateOf(f.id) === 'loaded').length : 0;
  const pageName = page ? (t ? t(`page.${page.id}.name`) : page.id) : (t ? t('ui.popup.allFeatures') : 'All');
  return { page: page ? { id: page.id, domain: page.domain, name: pageName } : null, pageName, groups, enabled, loaded, total: features.length, unmatched };
}

/** 全部功能点视图（未命中的页面 / 扩展总览用） */
export function buildAllView(opts) { return buildPageView({ ...opts, pageId: null }); }

/** 「按页面」页签的页面卡片列表（按 domain 顺序：store → community → tools） */
export function buildPagesOverview({ registry, flags, t }) {
  const order = ['store', 'community', 'tools'];
  const out = [];
  for (const p of registry.pages) {
    const fs = registry.features.filter((f) => f.pages.includes(p.id));
    if (!fs.length) continue;
    out.push({
      id: p.id, name: t ? t(`page.${p.id}.name`) : p.id, domain: p.domain,
      enabled: fs.filter((f) => flags.isOn(f.id)).length, total: fs.length,
      modules: [...new Set(fs.map((f) => f.module))],
      order: order.indexOf(p.domain),
    });
  }
  out.sort((a, b) => (a.order === b.order ? 0 : a.order - b.order));
  return out.map(({ order, ...rest }) => rest);
}

/** 按关键字过滤分组：模块名/功能点名/描述/id 命中即保留 */
export function filterGroups(groups, query) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return groups;
  const out = [];
  for (const g of groups) {
    if (`${g.name} ${g.id}`.toLowerCase().includes(q)) { out.push(g); continue; }
    const fs = g.features.filter((f) => `${f.name} ${f.desc} ${f.id}`.toLowerCase().includes(q));
    if (fs.length) out.push({ ...g, features: fs, onCount: fs.filter((f) => f.on).length, total: fs.length });
  }
  return out;
}

/** 模块三态开关的文案 key（与旧样式一致：绿=开 / 灰=关 / 黄=部分） */
export function moduleStateKey(state) {
  return state === 'on' ? 'ui.module.totalOn' : state === 'off' ? 'ui.module.totalOff' : 'ui.module.partial';
}

export function stateKey(state) { return `ui.state.${state || 'off'}`; }

/** 折叠状态辅助：ui.collapsed 里存的是 module id（按页面共用同一份） */
export function toggleCollapsed(collapsed, moduleId) {
  const set = new Set(collapsed || []);
  if (set.has(moduleId)) set.delete(moduleId); else set.add(moduleId);
  return [...set];
}

export function isCollapsed(collapsed, moduleId) { return Array.isArray(collapsed) && collapsed.includes(moduleId); }