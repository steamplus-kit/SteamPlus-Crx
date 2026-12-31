// 设置中心主控制器：4 页签（功能模块 / 当前页面 / 按页面 / 关于），全宽单列模块流（一行一个模块，不分左右栏）。
// 功能点支持「一行列表」（一行一项全宽三栏）与「卡片视图」（展开后固定一行 3 列铺满）双模式。
import { bootUi } from './ui-app.js';
import { buildPageView, buildGroups, buildPagesOverview } from '../core/list-view.js';
import { h, makeReloadBanner } from './ui-kit.js';
import { moduleIconBox, uiIcon } from './icons.js';
import { iconBoxStyle, groupLabel } from './module-meta.js';
import { aggregateAuthors, renderAbout } from './about-view.js';
import { moduleGroupBuckets, renderModStack, filterSettingsGroups, renderPageCard } from './settings-views.js';

const app = await bootUi({ needUrl: true });
const $ = (id) => document.getElementById(id);
const doc = document;
const VALID_TABS = ['modules', 'current', 'byPage', 'about'];
const LS_KEY = 'sk.v2.settings.view';

function loadSaved() { try { return JSON.parse(globalThis.localStorage.getItem(LS_KEY) || '{}'); } catch (_) { return {}; } }
function persistSaved() {
  try { globalThis.localStorage.setItem(LS_KEY, JSON.stringify({ featView: ui.featView })); } catch (_) {}
}

const saved = loadSaved();
const allModIds = app.registry.modules.map((m) => m.id);
const ui = {
  tab: 'modules',
  featView: saved.featView === 'cards' ? 'cards' : 'list',
  groupFilter: 'all',
  domainFilter: 'all',
  qMod: '', qCur: '', qPage: '',
  openPages: new Set(['store.app', app.page ? app.page.id : 'store.home']),
};

// 折叠状态（各自独立记忆，仅存于本次会话）：默认展开有代表性的首个模块/当前页全部模块，全宽头一行看清全局
const modCollapsed = new Set(allModIds.filter((id) => id !== 'libview'));
const curCollapsed = new Set();
const subCollapsed = new Map();

(function initFromHash() {
  const hsh = String(globalThis.location.hash || '').slice(1);
  if (VALID_TABS.includes(hsh)) ui.tab = hsh;
  const vp = buildPageView({ registry: app.registry, flags: app.flags, gate: app.gate, pageId: app.page ? app.page.id : null, t: app.t });
  if (vp.unmatched) allModIds.forEach((id) => curCollapsed.add(id)); // 未匹配页面回落 100 项时默认收起模块头，避免一屏过长
})();

function onToggleFeature(id, v) { app.setFeature(id, v); }
function onModuleSet(mid, on) {
  const ids = app.registry.features.filter((f) => f.module === mid).map((f) => f.id);
  app.flags.setMany(ids, on);
}
function setTab(tab) {
  if (!VALID_TABS.includes(tab)) return;
  ui.tab = tab;
  try { globalThis.history.replaceState(null, '', `#${tab}`); } catch (_) {}
  render();
}
function setFeatView(m) {
  ui.featView = m === 'cards' ? 'cards' : 'list';
  persistSaved();
  render();
}

function renderFeatSegs() {
  const t = app.t;
  for (const b of doc.querySelectorAll('[data-featview]')) {
    const m = b.dataset.featview;
    while (b.firstChild) b.removeChild(b.firstChild);
    b.className = `s-seg-btn${ui.featView === m ? ' active' : ''}`;
    b.title = m === 'cards' ? t('ui.feat.cards') : t('ui.feat.list');
    b.append(uiIcon(doc, m === 'cards' ? 'modules' : 'rows', 14, ui.featView === m ? '#67e8f9' : '#8b9bb0'), h(doc, 'span', { text: t(m === 'cards' ? 'ui.feat.cards' : 'ui.feat.list') }));
  }
}

function statCard(doc, iconName, rgb, label, valueText, subNode, onClick) {
  return h(doc, 'div', { class: `stat-card${onClick ? ' clickable' : ''}`, onClick },
    h(doc, 'div', { class: 'stat-ico', style: `background:linear-gradient(135deg,rgba(${rgb},.24),rgba(${rgb},.06));border:1px solid rgba(${rgb},.3)` },
      uiIcon(doc, iconName, 22, `rgb(${rgb})`)),
    h(doc, 'div', { class: 'stat-body' },
      h(doc, 'div', { class: 'stat-label', text: label }),
      h(doc, 'div', { class: 'stat-val', text: valueText }),
      h(doc, 'div', { class: 'stat-sub' }, subNode),
    ),
  );
}

function renderHeroAndStats() {
  const t = app.t;
  document.documentElement.lang = app.i18n.lang;
  const titleEl = $('title');
  while (titleEl.firstChild) titleEl.removeChild(titleEl.firstChild);
  const ft = t('ui.settings.title');
  const sp = ft.indexOf(' ');
  titleEl.append(h(doc, 'span', { class: 'tw-brand', text: sp > 0 ? ft.slice(0, sp) : ft }), h(doc, 'span', { class: 'tw-sub', text: sp > 0 ? ft.slice(sp + 1) : '' }));
  $('extVer').textContent = `v${app.VERSION}`;
  $('heroSub').textContent = t('ui.settings.heroSub');

  const curName = app.page ? t(`page.${app.page.id}.name`) : t('ui.settings.noPage');
  const curChip = $('curChip');
  while (curChip.firstChild) curChip.removeChild(curChip.firstChild);
  curChip.append(uiIcon(doc, 'cursor', 14, '#67e8f9'), h(doc, 'span', { text: `${t('ui.settings.currentTab')}: ${curName}` }));
  curChip.title = t('ui.tab.current');
  curChip.onclick = () => setTab('current');

  $('langBtn').textContent = app.i18n.lang === 'en-US' ? '中文' : 'English';
  $('helpBtn').textContent = t('ui.help.open');

  const reg = app.registry;
  const totalAll = reg.features.length;
  const onAll = reg.features.filter((f) => app.flags.isOn(f.id)).length;
  const rate = totalAll ? Math.round((onAll / totalAll) * 100) : 0;
  const buckets = moduleGroupBuckets(reg);
  const authors = aggregateAuthors(reg);
  const sRow = $('statsRow');
  while (sRow.firstChild) sRow.removeChild(sRow.firstChild);
  sRow.appendChild(statCard(doc, 'layers', '56,189,248', t('ui.ov.modules'), String(reg.modules.length), `${buckets.length} ${t('ui.ov.groupsUnit')}`));
  sRow.appendChild(statCard(doc, 'bolt', '52,211,153', t('ui.ov.enabled'), String(onAll),
    h(doc, 'span', { class: 'stat-rate' }, h(doc, 'span', { text: t('ui.ov.rate', { n: rate }) }), h(doc, 'span', { class: 'rate-track' }, h(doc, 'i', { style: `width:${rate}%` })))));

  const view = buildPageView({ registry: reg, flags: app.flags, gate: app.gate, pageId: app.page ? app.page.id : null, t });
  const scopeN = app.scopeStats ? app.scopeStats.enabled : view.enabled;
  const loadedN = app.scopeStats ? app.scopeStats.loaded : view.loaded;
  sRow.appendChild(statCard(doc, 'pulse', '96,165,250', t('ui.ov.loaded'), `${loadedN} / ${scopeN}`,
    h(doc, 'span', { text: curName }), () => setTab('current')));
  sRow.appendChild(statCard(doc, 'users', '192,132,252', t('ui.ov.authors'), String(authors.length), t('ui.ov.mit')));

  const tabMeta = {
    modules: { key: 'ui.tab.modules', icon: 'modules', badge: String(reg.modules.length) },
    current: { key: 'ui.tab.current', icon: 'cursor' },
    byPage: { key: 'ui.tab.byPage', icon: 'window', badge: String(reg.pages.length) },
    about: { key: 'ui.tab.about', icon: 'info' },
  };
  for (const btn of doc.querySelectorAll('#tabs .tab')) {
    const id = btn.dataset.tab;
    const meta = tabMeta[id];
    const active = ui.tab === id;
    while (btn.firstChild) btn.removeChild(btn.firstChild);
    btn.classList.toggle('active', active);
    btn.append(uiIcon(doc, meta.icon, 15, active ? '#67e8f9' : '#8b9bb0'), h(doc, 'span', { text: t(meta.key) }));
    if (meta.badge) btn.append(h(doc, 'em', { class: 'tab-badge', text: meta.badge }));
  }
  $('tab-modules').hidden = ui.tab !== 'modules';
  $('tab-current').hidden = ui.tab !== 'current';
  $('tab-byPage').hidden = ui.tab !== 'byPage';
  $('tab-about').hidden = ui.tab !== 'about';
  renderFeatSegs();
}

function setAllCollapsed(set, ids, collapsed) {
  for (const id of ids) { if (collapsed) set.add(id); else set.delete(id); }
}

function renderModulesTab() {
  const t = app.t;
  while ($('searchIco').firstChild) $('searchIco').removeChild($('searchIco').firstChild);
  $('searchIco').appendChild(uiIcon(doc, 'search', 16, '#7f8ea3'));
  $('searchMod').placeholder = t('ui.searchModules');
  $('expandAll').textContent = t('ui.expandAll');
  $('collapseAll').textContent = t('ui.collapseAll');
  $('allOn').textContent = t('ui.common.allOn');
  $('allOff').textContent = t('ui.common.allOff');

  const gc = $('groupChips');
  while (gc.firstChild) gc.removeChild(gc.firstChild);
  const allGroups = buildGroups({ registry: app.registry, flags: app.flags, gate: app.gate, t });
  const buckets = moduleGroupBuckets(app.registry);
  const mkChip = (label, val, count) => h(doc, 'span', {
    class: `gchip${ui.groupFilter === val ? ' active' : ''}`, role: 'button', dataset: { group: val },
    onClick: () => { ui.groupFilter = val; renderModulesTab(); },
  }, h(doc, 'span', { text: label }), h(doc, 'em', { text: String(count) }));
  gc.appendChild(mkChip(t('ui.filter.all'), 'all', allGroups.length));
  for (const b of buckets) {
    const on = b.modules.filter((m) => app.flags.moduleState(m.id) === 'on').length;
    gc.appendChild(mkChip(groupLabel(t, b.name), b.name, `${on}/${b.modules.length}`));
  }

  const byBucket = ui.groupFilter === 'all' ? allGroups : allGroups.filter((g) => g.group === ui.groupFilter);
  const shown = filterSettingsGroups(byBucket, ui.qMod, t);
  renderModStack(doc, $('modList'), shown, {
    t, featView: ui.featView, collapsedSet: modCollapsed, forceOpen: !!ui.qMod.trim(),
    onToggleModule: onModuleSet, onToggleFeature, onRefresh: renderModulesTab,
  });
}

function renderCurTab() {
  const t = app.t;
  while ($('searchIco2').firstChild) $('searchIco2').removeChild($('searchIco2').firstChild);
  $('searchIco2').appendChild(uiIcon(doc, 'search', 16, '#7f8ea3'));
  $('searchCur').placeholder = t('ui.common.search');
  $('curExpandAll').textContent = t('ui.expandAll');
  $('curCollapseAll').textContent = t('ui.collapseAll');

  const banner = $('curBanner');
  while (banner.firstChild) banner.removeChild(banner.firstChild);
  const view = buildPageView({ registry: app.registry, flags: app.flags, gate: app.gate, pageId: app.page ? app.page.id : null, t });
  const firstId = view.groups[0] ? view.groups[0].id : 'libview';
  banner.appendChild(h(doc, 'div', { class: 'cb-left' },
    moduleIconBox(doc, firstId, 44, 26, iconBoxStyle(firstId, 44)),
    h(doc, 'div', {},
      h(doc, 'div', { class: 'cb-title', text: app.page ? t(`page.${app.page.id}.name`) : t('ui.popup.allFeatures') }),
      h(doc, 'div', { class: 'cb-sub', text: app.page ? t('ui.popup.count', { n: view.enabled, m: view.loaded }) : t('ui.popup.unmatched', { n: view.total }) }),
    ),
  ));
  banner.appendChild(h(doc, 'div', { class: 'cb-right' },
    h(doc, 'button', { type: 'button', class: 'btn', text: t('ui.popup.pageAllOn'), onClick: () => toggleCurAll(true) }),
    h(doc, 'button', { type: 'button', class: 'btn ghost', text: t('ui.popup.pageAllOff'), onClick: () => toggleCurAll(false) }),
  ));

  const groups = filterSettingsGroups(view.groups, ui.qCur, t);
  renderModStack(doc, $('curList'), groups, {
    t, featView: ui.featView, collapsedSet: curCollapsed, forceOpen: !!ui.qCur.trim(),
    onToggleModule: (mid, on) => {
      const g = view.groups.find((x) => x.id === mid);
      const ids = g ? g.features.map((f) => f.id) : [];
      app.flags.setMany(ids, on);
    },
    onToggleFeature, onRefresh: renderCurTab,
  });
}

function toggleCurAll(on) {
  if (app.page) app.flags.setPage(app.page.id, on);
  else app.flags.setMany(app.registry.features.map((f) => f.id), on);
}

function renderByPage() {
  const t = app.t;
  while ($('searchIco3').firstChild) $('searchIco3').removeChild($('searchIco3').firstChild);
  $('searchIco3').appendChild(uiIcon(doc, 'search', 16, '#7f8ea3'));
  $('search2').placeholder = t('ui.common.search');
  $('expPages').textContent = t('ui.expandAll');
  $('colPages').textContent = t('ui.collapseAll');
  $('pageAllOn').textContent = t('ui.common.allOn');
  $('pageAllOff').textContent = t('ui.common.allOff');

  let pages = buildPagesOverview({ registry: app.registry, flags: app.flags, t });
  const dc = $('domainChips');
  while (dc.firstChild) dc.removeChild(dc.firstChild);
  const domains = [['all', t('ui.filter.all')], ['store', t('ui.domain.store')], ['community', t('ui.domain.community')], ['tools', t('ui.domain.tools')]];
  for (const [val, label] of domains) {
    const cnt = val === 'all' ? pages.length : pages.filter((p) => p.domain === val).length;
    dc.appendChild(h(doc, 'span', {
      class: `gchip${ui.domainFilter === val ? ' active' : ''}`, role: 'button',
      onClick: () => { ui.domainFilter = val; renderByPage(); },
    }, h(doc, 'span', { text: label }), h(doc, 'em', { text: String(cnt) })));
  }
  if (ui.domainFilter !== 'all') pages = pages.filter((p) => p.domain === ui.domainFilter);

  const q = ui.qPage.trim().toLowerCase();
  if (q) {
    pages = pages.filter((p) => `${p.name} ${p.id} ${p.modules.join(' ')}`.toLowerCase().includes(q)
      || app.registry.features.some((f) => f.pages.includes(p.id) && `${f.name} ${f.desc} ${(f.authors || []).join(' ')}`.toLowerCase().includes(q)));
  }

  const box = $('pages');
  while (box.firstChild) box.removeChild(box.firstChild);
  if (!pages.length) { box.appendChild(h(doc, 'div', { class: 'empty', text: t('ui.empty.search') })); return; }
  const frag = doc.createDocumentFragment();
  for (const p of pages) {
    frag.appendChild(renderPageCard(doc, p, {
      app, t, openSet: ui.openPages, subCollapsed, q: ui.qPage, onRefresh: renderByPage, onToggleFeature, featView: ui.featView,
    }));
  }
  box.appendChild(frag);
}

function renderReloadBanner() {
  const slot = $('reloadBannerSlot');
  if (!slot) return;
  while (slot.firstChild) slot.removeChild(slot.firstChild);
  const ids = app.pendingIds || [];
  if (!ids.length) return;
  const t = app.t;
  const banner = makeReloadBanner(doc, {
    count: ids.length,
    names: ids.map((id) => t(`feature.${id}.name`)),
    onReload: () => { app.reloadBusinessTab().then((ok) => { if (!ok) app.refreshTabStats(); }); },
    t,
  });
  if (banner) slot.appendChild(banner);
}

function render() {
  renderHeroAndStats();
  renderReloadBanner();
  if (ui.tab === 'modules') renderModulesTab();
  else if (ui.tab === 'current') renderCurTab();
  else if (ui.tab === 'byPage') renderByPage();
  else { renderAbout(doc, $('about'), app); $('copyrightNote').textContent = app.t('ui.copyrightNote'); }
}

for (const btn of doc.querySelectorAll('#tabs .tab')) btn.addEventListener('click', () => setTab(btn.dataset.tab));
for (const b of doc.querySelectorAll('[data-featview]')) b.addEventListener('click', () => setFeatView(b.dataset.featview));
$('langBtn').addEventListener('click', () => {
  const next = app.i18n.lang === 'en-US' ? 'zh-CN' : 'en-US';
  app.i18n.setLang(next);
  app.flags.setUi({ lang: next });
  render();
});
$('helpBtn').addEventListener('click', () => app.openHelp());
$('searchMod').addEventListener('input', (e) => { ui.qMod = e.target.value; renderModulesTab(); });
$('searchCur').addEventListener('input', (e) => { ui.qCur = e.target.value; renderCurTab(); });
$('search2').addEventListener('input', (e) => { ui.qPage = e.target.value; renderByPage(); });
$('expandAll').addEventListener('click', () => { setAllCollapsed(modCollapsed, allModIds, false); renderModulesTab(); });
$('collapseAll').addEventListener('click', () => { setAllCollapsed(modCollapsed, allModIds, true); renderModulesTab(); });
$('curExpandAll').addEventListener('click', () => { setAllCollapsed(curCollapsed, allModIds, false); renderCurTab(); });
$('curCollapseAll').addEventListener('click', () => { setAllCollapsed(curCollapsed, allModIds, true); renderCurTab(); });
$('allOn').addEventListener('click', () => app.flags.setMany(app.registry.features.map((f) => f.id), true));
$('allOff').addEventListener('click', () => app.flags.setMany(app.registry.features.map((f) => f.id), false));
$('expPages').addEventListener('click', () => {
  for (const p of buildPagesOverview({ registry: app.registry, flags: app.flags, t: app.t })) {
    if (ui.domainFilter === 'all' || p.domain === ui.domainFilter) ui.openPages.add(p.id);
  }
  renderByPage();
});
$('colPages').addEventListener('click', () => { ui.openPages.clear(); renderByPage(); });
$('pageAllOn').addEventListener('click', () => app.flags.setMany(app.registry.features.map((f) => f.id), true));
$('pageAllOff').addEventListener('click', () => app.flags.setMany(app.registry.features.map((f) => f.id), false));
app.tabs.onActivated(() => app.refreshTabStats());
let tabsUpdTimer = null;
app.tabs.onUpdated((_tabId, change) => {
  if (!change || (!change.url && change.status !== 'complete')) return;
  if (tabsUpdTimer) clearTimeout(tabsUpdTimer);
  tabsUpdTimer = setTimeout(() => { app.refreshTabStats(); }, 300);
});

app.subscribe(render);
app.refreshTabStats().then(() => render());
render();
