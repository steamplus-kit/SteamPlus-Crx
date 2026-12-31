// 设置中心视图组件：全宽单列模块流辅助（分组聚合、英文代号）与「按页面」全宽折叠卡片。
// 所有模块统一一行一个纵向排列（不左右分栏、不多列并排）；展开体内由 featView 决定一行列表或 3 列卡片。
// 仅使用 h()/setAttribute（兼容假 DOM），不直接访问浏览器扩展 API。
import { buildGroups } from '../core/list-view.js';
import { h, makeSwitch, makeCaret, makeAccordion } from './ui-kit.js';
import { pageIconBox } from './icons.js';
import { MODULE_THEME } from './module-meta.js';

/** 按 registry.modules 原有顺序聚合模块分组标签 */
export function moduleGroupBuckets(registry) {
  const out = [];
  for (const m of registry.modules) {
    const name = m.group || '其他';
    let b = out.find((x) => x.name === name);
    if (!b) { b = { name, modules: [] }; out.push(b); }
    b.modules.push(m);
  }
  return out;
}

/** 模块英文代号（用于全宽模块头副标题，非英文或同名时不重复显示） */
export function moduleEnText(id, name) {
  const theme = MODULE_THEME[id];
  const en = theme && theme.en ? theme.en : '';
  return en && en !== name ? en : '';
}

/** 把一组模块渲染成全宽单列手风琴（一行一个模块，纵向铺满） */
export function renderModStack(doc, container, groups, ctx) {
  while (container.firstChild) container.removeChild(container.firstChild);
  if (!groups.length) {
    container.appendChild(h(doc, 'div', { class: 'empty', text: ctx.t('ui.empty.search') }));
    return;
  }
  const t = ctx.t;
  for (const g of groups) {
    const isOpen = ctx.forceOpen ? true : !ctx.collapsedSet.has(g.id);
    container.appendChild(makeAccordion(doc, g, {
      t, rich: true, rowLayout: 'line', featView: ctx.featView,
      brief: t(`ui.mdesc.${g.id}`), enText: moduleEnText(g.id, g.name),
      collapsed: !isOpen,
      onToggleCollapse: () => {
        if (ctx.collapsedSet.has(g.id)) ctx.collapsedSet.delete(g.id); else ctx.collapsedSet.add(g.id);
        ctx.onRefresh();
      },
      onToggleModule: ctx.onToggleModule,
      onToggleFeature: ctx.onToggleFeature,
    }));
  }
}

/** 按功能点 / 模块名 / 简介 / 作者过滤（搜索时保留模块真实 total/state，命中数用 matchCount 单独展示） */
export function filterSettingsGroups(groups, query, t) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return groups;
  const out = [];
  for (const g of groups) {
    const selfText = `${g.name} ${g.id} ${moduleEnText(g.id, g.name)} ${t(`ui.mdesc.${g.id}`)} ${(g.authors || []).join(' ')}`.toLowerCase();
    if (selfText.includes(q)) { out.push(g); continue; }
    const fs = g.features.filter((f) => `${f.name} ${f.desc} ${f.id} ${(f.authors || []).join(' ')}`.toLowerCase().includes(q));
    if (fs.length) out.push({ ...g, features: fs, matchCount: fs.length });
  }
  return out;
}

/** 「按页面」美化卡片：页面图标 + 名称 + 域标签 + 计数 + 本页三态总开关；展开后整行铺满，内部子模块一行一个 */
export function renderPageCard(doc, p, ctx) {
  const { app, t } = ctx;
  const open = ctx.openSet.has(p.id);
  const sw = makeSwitch(doc, {
    checked: p.enabled > 0, indeterminate: p.enabled > 0 && p.enabled < p.total, title: p.name,
    onChange: () => app.flags.setPage(p.id, p.enabled < p.total),
  });
  const head = h(doc, 'div', { class: 'pcard-head' },
    makeCaret(doc, open, 'pc-caret'),
    pageIconBox(doc, p.id, 36, 21),
    h(doc, 'div', { class: 'pc-title' },
      h(doc, 'div', { class: 'pc-name', text: p.name }),
      h(doc, 'div', { class: 'pc-sub' },
        h(doc, 'span', { class: `chip ${p.domain}`, text: t(`ui.domain.${p.domain}`) }),
        h(doc, 'span', { class: 'pc-cnt' }, h(doc, 'b', { text: String(p.enabled) }), ` / ${p.total}`),
      ),
    ),
    sw.el,
  );
  head.addEventListener('click', (ev) => {
    const tag = ev && ev.target && String(ev.target.tag || ev.target.tagName || '').toLowerCase();
    const cls = ev && ev.target && String(ev.target.className || '');
    if (tag === 'input' || tag === 'label' || cls.includes('slider')) return;
    if (ctx.openSet.has(p.id)) ctx.openSet.delete(p.id); else ctx.openSet.add(p.id);
    ctx.onRefresh();
  });
  const card = h(doc, 'div', { class: `pcard${open ? ' open' : ''}`, dataset: { page: p.id } }, head);
  if (open) {
    const body = h(doc, 'div', { class: 'pcard-body' });
    const fs = app.registry.features.filter((f) => f.pages.includes(p.id));
    const groups = filterSettingsGroups(buildGroups({ registry: app.registry, flags: app.flags, gate: app.gate, features: fs, t }), ctx.q || '', t);
    if (!groups.length) body.appendChild(h(doc, 'div', { class: 'empty', text: t('ui.empty.search') }));
    for (const g of groups) {
      const cKey = `${p.id}::${g.id}`;
      const collapsed = ctx.q && ctx.q.trim() ? false : (ctx.subCollapsed.has(cKey) ? ctx.subCollapsed.get(cKey) : false);
      body.appendChild(makeAccordion(doc, g, {
        t, rich: true, rowLayout: 'line', featView: ctx.featView || 'list',
        brief: t(`ui.mdesc.${g.id}`), enText: moduleEnText(g.id, g.name),
        collapsed,
        onToggleCollapse: () => { ctx.subCollapsed.set(cKey, !collapsed); ctx.onRefresh(); },
        onToggleModule: (mid, v) => {
          const ids = app.registry.features.filter((f) => f.module === mid && f.pages.includes(p.id)).map((f) => f.id);
          app.flags.setMany(ids, v);
        },
        onToggleFeature: (id, v) => ctx.onToggleFeature(id, v),
      }));
    }
    card.appendChild(body);
  }
  return card;
}
