// 弹窗：当前页面的模块手风琴 + 下方「其他页面模块」折叠区 + 本页全开/全关 + 设置入口
// 未命中任何页面规则时（不相关页面）自动回落到「全部功能点」视图：25 个模块 / 100 项仍可开关。
import { bootUi } from './ui-app.js';
import { buildPageView, buildGroups } from '../core/list-view.js';
import { renderGroups, h, makeCaret, makeReloadBanner } from './ui-kit.js';

const app = await bootUi();
const $ = (id) => document.getElementById(id);
let otherOpen = false;
let statsTimer = null;
// 用户在本次弹窗内手动改过的折叠状态（moduleId -> 是否折叠），优先于默认策略
const manualCollapsed = new Map();

function scheduleStatsRefresh(delay = 500) {
  if (statsTimer) clearTimeout(statsTimer);
  statsTimer = setTimeout(() => { app.refreshTabStats(); }, delay);
}

function view() {
  return buildPageView({ registry: app.registry, flags: app.flags, gate: app.gate, pageId: app.page ? app.page.id : null, t: app.t });
}

function render() {
  const t = app.t;
  const doc = document;
  document.documentElement.lang = app.i18n.lang;
  $('title').textContent = t('ui.settings.title');
  $('extVer').textContent = `v${app.VERSION}`;
  const v = view();
  const pageMode = !!app.page;
  $('pageOn').textContent = pageMode ? t('ui.popup.pageAllOn') : t('ui.common.allOn');
  $('pageOff').textContent = pageMode ? t('ui.popup.pageAllOff') : t('ui.common.allOff');
  $('openSettings').textContent = t('ui.settings.title');
  $('openHelp').textContent = t('ui.help.open');
  $('note').textContent = t('ui.popup.refreshNote');

  const cur = $('curPage');
  const nOn = app.scopeStats ? app.scopeStats.enabled : v.enabled;
  const nLoaded = app.scopeStats ? app.scopeStats.loaded : v.loaded;
  while (cur.firstChild) cur.removeChild(cur.firstChild);
  if (pageMode) {
    cur.append(
      `${t('ui.popup.currentPage')} · `,
      h(doc, 'b', { text: v.pageName }),
      h(doc, 'span', { class: 'cnt', text: t('ui.popup.count', { n: nOn, m: nLoaded }) }),
    );
  } else {
    cur.append(
      h(doc, 'b', { text: t('ui.popup.allFeatures') }),
      h(doc, 'span', { class: 'cnt', text: `${t('ui.popup.unmatched', { n: v.total })} · 已开启 ${nOn} 项` }),
    );
    cur.style.whiteSpace = 'normal';
  }

  // 当前业务页有「刷新后生效」更改时展示统一横幅（一键刷新业务标签页）
  const oldBanner = doc.getElementById('reloadBanner');
  if (oldBanner && oldBanner.parentNode) oldBanner.parentNode.removeChild(oldBanner);
  const pendingIds = app.pendingIds || [];
  if (pendingIds.length) {
    const banner = makeReloadBanner(doc, {
      count: pendingIds.length,
      names: pendingIds.map((id) => t(`feature.${id}.name`)),
      onReload: () => { app.reloadBusinessTab().then((ok) => { if (!ok) scheduleStatsRefresh(600); }); },
      t,
    });
    if (banner && cur.parentNode) cur.parentNode.insertBefore(banner, cur.nextSibling);
  }

  const toggleCollapseWith = (effectiveCollapsed) => (id) => {
    const curVal = effectiveCollapsed(id);
    manualCollapsed.set(id, !curVal);
    // 同步内核存储的 collapsed 列表，保持多页面状态一致
    app.toggleCollapse(id);
    render();
  };

  // 当前页面：模块超过 3 个时默认全部折叠为模块头（首屏一屏看全所有模块总开关）；≤3 个模块时默认展开
  const curCollapsed = (id) => {
    if (manualCollapsed.has(id)) return manualCollapsed.get(id);
    if (v.groups.length > 3) return true;
    return app.isCollapsed(id);
  };
  const curOpts = {
    t,
    isCollapsed: curCollapsed,
    onToggleCollapse: toggleCollapseWith(curCollapsed),
    onToggleModule: (id) => { app.toggleModule(id); scheduleStatsRefresh(); },
    onToggleFeature: (id, val) => { app.setFeature(id, val); scheduleStatsRefresh(); },
  };

  const list = $('list');
  const scroll = list.scrollTop;
  renderGroups(doc, list, v.groups, curOpts);

  // 命中具体页面时，下方提供「其他页面模块」折叠区（默认收起）；
  // 展开后内部各模块也默认收起为模块条目（保留开关与计数，点击箭头展开子功能点），避免 24 组一次性铺满。
  if (pageMode) {
    const curModIds = new Set(v.groups.map((g) => g.id));
    const otherFeatures = app.registry.features.filter((f) => !curModIds.has(f.module));
    const otherGroups = buildGroups({ registry: app.registry, flags: app.flags, gate: app.gate, features: otherFeatures });
    if (otherGroups.length) {
      const otherCollapsed = (id) => (manualCollapsed.has(id) ? manualCollapsed.get(id) : true);
      const wrap = h(doc, 'div', { class: 'other-fold' });
      const head = h(doc, 'div', { class: `other-head${otherOpen ? ' open' : ''}`, role: 'button', tabindex: '0' },
        makeCaret(doc, otherOpen),
        h(doc, 'span', { class: 'other-title', text: t('ui.popup.otherModules') }),
        h(doc, 'span', { class: 'other-cnt', text: String(otherGroups.length) }),
      );
      head.addEventListener('click', () => { otherOpen = !otherOpen; render(); });
      wrap.appendChild(head);
      if (otherOpen) {
        const body = h(doc, 'div', { class: 'other-body' });
        renderGroups(doc, body, otherGroups, {
          ...curOpts,
          isCollapsed: otherCollapsed,
          onToggleCollapse: toggleCollapseWith(otherCollapsed),
        });
        wrap.appendChild(body);
      }
      list.appendChild(wrap);
    }
  }
  list.scrollTop = scroll;
}

function toggleAll(on) {
  if (app.page) { app.flags.setPage(app.page.id, on); } else {
    app.flags.setMany(app.registry.features.map((f) => f.id), on);
  }
  scheduleStatsRefresh(750);
}
$('pageOn').addEventListener('click', () => toggleAll(true));
$('pageOff').addEventListener('click', () => toggleAll(false));
app.tabs.onActivated(() => scheduleStatsRefresh(80));
app.tabs.onUpdated((_tabId, change) => { if (change && (change.url || change.status === 'complete')) scheduleStatsRefresh(250); });
$('openSettings').addEventListener('click', () => app.openSettings());
$('openHelp').addEventListener('click', () => app.openHelp());

app.subscribe(render);
render();
app.refreshTabStats();
