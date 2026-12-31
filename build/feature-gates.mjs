// 功能点门控映射（v2.20.0）：把 100 个功能点映射到「CSS 即时隐藏选择器 + 精确代码守卫」。
// 设计原则：
//  1. 能独立成链/文件的功能 → 由后台按开关直接决定链是否注册（关闭即 0 注入）。
//  2. 同一文件内的子功能 → 以 CSS display:none 隐藏入口/面板/徽章为主（关立即消失、开无损恢复 DOM 状态），
//     辅以「打开弹窗/提交动作入口」函数守卫（关时拦截动作，开时动作恢复）与「Tab 条件分支」守卫。
//  3. 所有代码补丁在构建期断言命中次数 === expect，并用 new vm.Script 校验语法，绝不允许产出语法破损脚本。

export const CHAIN_PLAN = [
  // 单包模块（module -> 旧包 id 同名）
  ...['libview', 'family', 'wishlist', 'cart', 'market', 'listings', 'badges', 'profile', 'friend',
    'activity', 'workshop', 'points', 'calendar', 'replay', 'review', 'freelib', 'ai', 'steamdb',
    'nexusmods', 'epic', 'ea'].map((m) => ({ module: m, packs: [m] })),
  // account 拆成三条独立包链（按前缀过滤功能点；按上游各自的 matches 精确匹配页面）
  { module: 'account', packs: ['license', 'spending', 'refund'], splitByPrefix: true },
  // 3 个新脚本
  { module: 'tagfilter', custom: 'tagfilter' },
  { module: 'wishlistpage', custom: 'wishlistpage' },
  { module: 'registerkey', custom: 'registerkey' },
];

// CSS 隐藏选择器（关闭时注入 display:none !important；开启时移除即恢复原 DOM 状态）
export const HIDE = {
  // 游戏库 SGLV 13 项
  'sglv.panel': ['.sglv-menu-wrap', '.sglv-overlay:not(.sgc-overlay):not(.sgsh-overlay)', '.sglv-panel:not(.sgc-panel):not(.sgsh-panel)'],
  'sglv.marks': ['.sglv-card-badge.owned', '.sglv-store-mark', '.sg-store-badge', '.sglv-card-own-badge'],
  'sglv.search': ['#sglv-global-search', '#sglv-global-search-pop'],
  'sglv.showcase': ['.sglv-tab[data-tab="showcase"]', '.sgsh-overlay', '.sgsh-panel'],
  'sglv.shelf': ['#sgis-shelf-btn', '.sglv-shelf-btn', '.sglv-panel [data-tab="shelf"]'],
  'sglv.stats': ['.sglv-tab[data-tab="trend"]', '.sglv-trend-wrap', '.sglv-stats-dashboard'],
  'sglv.play': ['.sglv-tab[data-tab="playtime"]', '.sglv-tab[data-tab="playdata"]', '.sglv-tab[data-tab="cloudsave"]', '.sglv-playtime-wrap', '.sglv-cs-wrap'],
  'sglv.wishlist': ['.sglv-tab[data-tab="wishlist"]', '.sglv-wishlist-wrap'],
  'sglv.ptw': ['#sglv-data-analysis-btn', '#sglv-pt-all-overlay', '.sglv-ptw-overlay'],
  'sglv.collection': ['.sglv-collection-btn', '.sgc-overlay', '.sgc-panel', '#sgc-body', '#sgis-collection-btn'],
  'sglv.series': ['.sglv-pub-mode-switch', '.sglv-series-flat-item', '.sglv-pub-mode-btn[data-mode="series"]'],
  'sglv.region': ['.sglv-tab[data-tab="prices"]', '.sgis-gift-card', '.sglv-price-region'],
  'sglv.sidebar': ['#sgis-fab', '#sgis-panel', '.sgis-pane'],

  // 家庭库 family 6 项
  'family.marks': ['.fa-dlc-owned-mark', '.fa-store-badge', '.fa-own-mark', '.fa-lib-badge'],
  'family.panel': ['#familyAnalysisPanel', '[data-fa-plugin-ui="1"]'],
  'family.insight': ['#familyAnalysisPanel [data-fa-tab="value"]', '#familyAnalysisPanel [data-fa-tab="insights"]', '#familyAnalysisPanel [data-fa-tab="heatmap"]', '[data-value-content]'],
  'family.trend': ['#familyAnalysisPanel [data-fa-tab="growth"]', '#familyAnalysisPanel [data-fa-tab="activity"]', '#familyAnalysisPanel [data-fa-tab="playactivity"]', '[data-growth-content]'],
  'family.wishlist': ['#familyAnalysisPanel [data-fa-tab="wishlist"]', '[data-wishlist-content]'],
  'family.share': ['#familyAnalysisPanel [data-fa-tab="share"]', '[data-share-content]'],

  // 愿望单增强侧栏 9 项（swe- 前缀）
  'wishlist.dashboard': ['.swe-kpi-row', '.swe-overview-kpis', '.swe-trend-section', '.swe-heatmap-block', '.swe-content-analytics'],
  'wishlist.tagview': ['.swe-tag-grid', '.swe-cat-list'],
  'wishlist.histlow': ['#swe-hl-bar', '.swe-hl-bar', '#swe-histlow-container', '.swe-histlow-section'],
  'wishlist.decision': ['.swe-hl-card', '.swe-decision-card', '.swe-dc-wrap'],
  'wishlist.links': ['.swe-link-chips', '.swe-ext-chip', '.swe-gl-chip', 'a.swe-link-chip'],
  'wishlist.cart': ['.swe-cart-btns', '.swe-cart-btn', '#swe-sd-cart-btn', '.swe-sd-btn-cart', '.swe-sd-btn-shelf'],
  'wishlist.manage': ['#swe-manage-btn', '.swe-batch-toolbar', '.swe-mg-wrap'],
  'wishlist.rank': ['.swe-content-leaderboard', '.swe-lb-body', '.swe-lb-head'],
  'wishlist.region': ['.swe-rc', '.swe-rc-row'],

  // 愿望单页内增强 WLE 3 项（shc- 前缀，与 spending 的 .shc-primary-currency-hint 不冲突）
  'wle.prices': ['.shc-price', '.shc-low-slot', '.shc-mobile-lowline', '#shc-country-controls'],
  'wle.total': ['#shc-wishlist-summary'],
  'wle.countdown': ['#shc-sale-countdown', '.shc-cart-countdown-host'],

  // 游戏库标签筛选 / 激活增强（3 新脚本；tagfilter 还按独立文件链 0 注入）
  'tagfilter.library': ['.stf-top'],
  'tagfilter.wishlist': ['.stf-top'],
  'registerkey.batch': ['#srk-start', '#srk-stop'],
  'registerkey.subid': ['.srk-sub-chip'],
  'registerkey.reason': ['.srk-why'],
  'registerkey.export': ['#srk-csv', '#srk-json', '#srk-txt'],

  // 账户：许可 3 / 消费 2 / 可退 2
  'license.classify': ['.slc-panel', '#slc-dt-wrap', '.slc-analysis-panels'],
  'license.delisted': ['[class*="slc-dlst"]'],
  'license.bulk': ['#slc-redeem-modal'],
  'spending.classify': ['#steam-wallet-history-filter'],
  'spending.tools': ['.shc-primary-currency-hint', '.shc-ybar', '#shc-ybar-tip', '.shc-year-btn'],
  'refund.badge': ['.srr-badge'],
  'refund.summary': ['#srr_summary'],

  // 购物车 cart 4 项
  'cart.cny': ['.sce-cny', '.sce-row-cny'],
  'cart.countdown': ['.sce-tag.is-dl'],
  'cart.region': ['.sce-tag.is-reg', '.sce-tag.is-own', '.sce-s-regions', '.sce-regions'],
  'cart.shelf': ['.sce-holdbar', '.sce-shelve-btn', '.sce-panel', '.sce-shelf-count'],

  // 市场 market 5 项
  'market.summary': ['#sme-tab-summary', '.sme-summary-pane'],
  'market.relist': ['.sme-relist-section', '.sme-relist-btn', '#sme-tab-relist'],
  'market.depth': ['.sme-cn-book-price', '.sme-ob-variant-price', '.sme-spread-box', '#sme-tab-orderbook'],
  'market.batch': ['.sme-ml-check', '.sme-batch-check', '.sme-batch-toolbar'],
  'market.convert': ['.sme-ref-price', '.sme-ref-net', '.sme-order-cny'],

  // 挂单聚合 / 徽章 / 个人主页 / 好友 / 动态
  'listings.group': ['.slg-group', '.slg-wrap', '.smlg-group'],
  'badges.grid': ['#sbc-root'],
  'badges.price': ['.sbc-card-tile-price', '.sbc-detail-card-price', '.sbc-detail-card-list-prices', '.sbc-detail-card-prices', '.sbc-ap-price-value', '.sbc-ap-price-total', '.sbc-ap-price-cover'],
  'badges.value': ['.sbc-card-value-badge'],
  'badges.foil': ['.sbc-card-craft-badge', '.sbc-badge-row-foil-tag', '.sbc-ugv-craftable-tag', '.sbc-detail-card-foil-badge', '.sbc-detail-card-foil-tag', '.sbc-card-type-badge--foil'],
  'profile.header': ['.spb-id'],
  'profile.recent': ['.spb-recent'],
  'profile.friends': ['.spb-friends'],
  'profile.showcase.game': ['.profile_customization.spbsc:not(.spbb):not(.spba)'],
  'profile.showcase.badge': ['.spbb'],
  'profile.showcase.ach': ['.spba'],
  'profile.compare': ['.spbsc-cmp', '.spb-compare-btn'],
  'friend.days': ['.sfd-days', '.sfd-friend-days', '[class*="sfd-days"]'],
  'friend.vac': ['.sfd-vac', '#sfd-vac-status', '[class*="sfd-vac"]'],
  'friend.monitor': ['#sfd-monitor', '.sfd-monitor', '[class*="sfd-monitor"]'],
  'friend.dashboard': ['[id^="sfd-ov-"]'],

  // 动态 / 工坊 / 点数 / 日历 / 回顾 / 评测
  'activity.filter': ['#sf-filter-bar', '.sf-filter-bar', '#sf-sidebar-nav', '#sf-sidebar-overlay'],
  'activity.lightbox': ['#sf-activity-overlay'],
  'activity.hover': ['.sf-userinfo-popup'],
  'workshop.batch': ['.swe-sub', '.swe-batch-sub'],
  'workshop.viewer': ['.swv-overlay', '.workshop-viewer', '.sw-viewer'],
  'workshop.manage': ['.swm-panel', '.workshop-manage'],
  'points.browse': ['.spse-wrap', '.spse-bar', '.spse-toolbar'],
  'points.pinyin': ['.spse-pinyin', '.spse-search-tip'],
  'calendar.panel': ['.spc-panel', '.sc-calendar', '.spc-wrap'],
  'calendar.detail': ['.spc-detail', '.spc-modal'],
  'replay.stats': ['.srd-dashboard', '.srd-kpis', '.srd-overview'],
  'replay.export': ['.srd-export', '.srd-export-btn'],
  'review.editor': ['.sre-panel', '.sre-editor', '.sre-wrap'],
  'review.draft': ['.sre-draft-status', '.sre-draft-badge'],

  // 免费入库 / AI / SteamDB / N 网 / Epic / EA
  'freelib.sync': ['.sfl-sync-status', '.sfl-ledger-badge'],
  'freelib.bulk': ['.sfl-bulk-panel', '.sfl-sub-panel'],
  'freelib.account': ['.sfl-accounts', '.sfl-account-list'],
  'ai.news': ['#sa-fab', '#sa-panel'],
  'ai.chat': ['#sa-fab', '#sa-panel'],
  'ai.bridge': ['.sa-bridge-badge'],
  'steamdb.sort': ['.sdb-sort-bar', '.sdb-sorter', '.fp-sort-bar'],
  'steamdb.queue': ['.sdb-queue', '.fp-queue'],
  'steamdb.cnprice': ['.sdb-cn-cur', '.sdb-cn-price'],
  'nexus.cn': ['.nme-zh', '[class*="nme-zh"]'],
  'nexus.scroll': ['.nme-scroll-btn', '.nme-auto-scroll'],
  'nexus.collection': ['.nme-dl-btn', '.nme-collection-btn'],
  'epic.free': ['.epic-helper .free-status, [class*="freeStatus"]', '#freeStatus'],
  'epic.inventory': ['#panel .tabs', '#panel'],
  'ea.library': ['.eae-panel', '.ea-lib-panel'],
  'ea.ranking': ['.eae-ranking', '.ea-ranking'],
  'ea.timeline': ['.eae-timeline', '.ea-timeline'],
};

// 代码补丁：作用于特定文件（file 为相对 ext 根路径，或 'vendor:<name>' 表示 3 个新脚本之一）。
// 支持两种补丁：
//  - fn: 函数名（字符串或 { name, ret, expect }），在函数体第一行插入开关守卫
//  - cond: { find, fid, expect } → 在 if (...) 条件末尾追加 && __SK_ON__(fid)，仅拦截分支执行
//  - replace: { find, rep, expect } → 精确字符串替换（断言命中次数 === expect）
export const CODE_PATCHES = [
  // 可退 2 项（调用行精准包裹，每次 srrRender 重绘时自动按最新开关执行）
  {
    file: 'refund/steam-refund-radar.js',
    items: [
      { kind: 'replace', feature: 'refund.badge', expect: 1, find: 'srrRenderBadges(rows);', rep: 'if (!window.__SK_ON__ || window.__SK_ON__("refund.badge")) srrRenderBadges(rows);' },
      { kind: 'replace', feature: 'refund.summary', expect: 1, find: 'srrRenderSummary(rows);', rep: 'if (!window.__SK_ON__ || window.__SK_ON__("refund.summary")) srrRenderSummary(rows);' },
    ],
  },
  // 多币种与年度分析入口守卫
  {
    file: 'spending/steam-spending-history-classifier.js',
    items: [
      { kind: 'fn', feature: 'spending.tools', name: 'showYearly', expect: 1 },
    ],
  },
  // SGLV：游戏收藏打开面板守卫 + 游戏数据分析打开调用守卫
  {
    file: 'library/steam-game-library-viewer.js',
    items: [
      { kind: 'fn', feature: 'sglv.collection', name: 'openCollection', expect: 1 },
      { kind: 'replace', feature: 'sglv.ptw', expect: 1, find: 'try { openGameDataWindow(); }', rep: 'try { if (!window.__SK_ON__ || window.__SK_ON__("sglv.ptw")) openGameDataWindow(); }' },
      {
        kind: 'replace', feature: 'sglv.tabs', expect: 1,
        find: 'function switchToTab(tabName) {',
        rep: 'function switchToTab(tabName) {\n        var __skTabGate = { showcase: "sglv.showcase", playtime: "sglv.play", playdata: "sglv.play", cloudsave: "sglv.play", wishlist: "sglv.wishlist", trend: "sglv.stats", prices: "sglv.region" };\n        if (__skTabGate[tabName] && typeof window !== "undefined" && window.__SK_ON__ && !window.__SK_ON__(__skTabGate[tabName])) return;',
      },
    ],
  },
  // family：Tab 条件分支守卫（仅拦截对应 Tab 的渲染分支）
  {
    file: 'family/steam-family-game-analysis.js',
    items: [
      { kind: 'cond', feature: 'family.insight', expect: 2, find: "if (tabId === 'value') {", rep: "if (tabId === 'value' && (!window.__SK_ON__ || window.__SK_ON__('family.insight'))) {" },
      { kind: 'cond', feature: 'family.insight', expect: 1, find: "if (tabId === 'insights') {", rep: "if (tabId === 'insights' && (!window.__SK_ON__ || window.__SK_ON__('family.insight'))) {" },
      { kind: 'cond', feature: 'family.insight', expect: 2, find: "if (tabId === 'heatmap') {", rep: "if (tabId === 'heatmap' && (!window.__SK_ON__ || window.__SK_ON__('family.insight'))) {" },
      { kind: 'cond', feature: 'family.trend', expect: 1, find: "if (tabId === 'growth') {", rep: "if (tabId === 'growth' && (!window.__SK_ON__ || window.__SK_ON__('family.trend'))) {" },
      { kind: 'cond', feature: 'family.wishlist', expect: 1, find: "if (tabId === 'wishlist') {", rep: "if (tabId === 'wishlist' && (!window.__SK_ON__ || window.__SK_ON__('family.wishlist'))) {" },
      { kind: 'cond', feature: 'family.share', expect: 1, find: "if (tabId === 'share') {", rep: "if (tabId === 'share' && (!window.__SK_ON__ || window.__SK_ON__('family.share'))) {" },
    ],
  },
  {
    file: 'license/steam-license-classifier.js',
    items: [
      { kind: 'fn', feature: 'license.bulk', name: 'showRedeem', expect: 1 },
    ],
  },
  {
    file: 'cart/steam-cart-enhanced.js',
    items: [
      { kind: 'replace', feature: 'cart.countdown', expect: 1, find: 'if (settings.showCountdown && row.enrich && row.enrich.endTs) {', rep: "if (settings.showCountdown && (!window.__SK_ON__ || window.__SK_ON__('cart.countdown')) && row.enrich && row.enrich.endTs) {" },
      { kind: 'replace', feature: 'cart.region', expect: 2, find: 'if (settings.showRegion) {\n', rep: "if (settings.showRegion && (!window.__SK_ON__ || window.__SK_ON__('cart.region'))) {\n" },
    ],
  },
  // market：上架汇总 / 订单深度分支守卫
  {
    file: 'market/steam-market-enhancer.js',
    items: [
      { kind: 'replace', feature: 'market.summary', expect: 1, find: "if (tab === 'summary') renderSummary(pane);", rep: "if (tab === 'summary' && (!window.__SK_ON__ || window.__SK_ON__('market.summary'))) renderSummary(pane);" },
      { kind: 'replace', feature: 'market.depth', expect: 1, find: "else if (tab === 'orderbook') renderOrderBook(pane);", rep: "else if (tab === 'orderbook' && (!window.__SK_ON__ || window.__SK_ON__('market.depth'))) renderOrderBook(pane);" },
      { kind: 'replace', feature: 'market.batch', expect: 1, find: "if (settings.get('marketBatchButtons')) injectMyListingCheckbox(row, data);", rep: "if (settings.get('marketBatchButtons') && (!window.__SK_ON__ || window.__SK_ON__('market.batch'))) injectMyListingCheckbox(row, data);" },
    ],
  },
  // 激活增强 RK：批量提交动作守卫 + SubID 徽章生成守卫（返回 ''）
  {
    file: 'vendor/Steam-Registerkey-Enhancer.js',
    items: [
      { kind: 'fn', feature: 'registerkey.batch', name: 'startRun', expect: 1 },
      { kind: 'fn', feature: 'registerkey.subid', name: 'subChip', ret: "''", expect: 1 },
    ],
  },
];

/** 对单个文件代码应用它的全部补丁（严格命中计数断言 + 语法校验由调用方负责） */
// 好友动态社交中心 v4.44+（上游原生同步链）功能点门控补丁：
// - reload 项（activity.filter / activity.lightbox）用 mode:'boot' 启动守卫（读取 __SK_BOOT_ON__），刷新后彻底启停；
// - live 项（activity.hover 好友悬浮卡）用实时 __SK_ON__ 守卫，开关即时拦截创建，配合 HIDE 立即隐藏已弹出的卡片。
CODE_PATCHES.push({
  file: 'activity/steam-activity-modern.js',
  items: [
    { kind: 'fn', feature: 'activity.filter', mode: 'boot', name: 'createFilterBar', expect: 1 },
    { kind: 'fn', feature: 'activity.filter', mode: 'boot', name: 'createWaterfallButton', expect: 1 },
    { kind: 'fn', feature: 'activity.filter', mode: 'boot', name: 'createLayoutToggleButton', expect: 1 },
    { kind: 'fn', feature: 'activity.filter', mode: 'boot', name: 'createBulkLikeButton', expect: 1 },
    { kind: 'fn', feature: 'activity.filter', mode: 'boot', name: 'createSidebarNav', expect: 1 },
    { kind: 'fn', feature: 'activity.filter', name: 'openWaterfallView', expect: 1 },
    { kind: 'fn', feature: 'activity.lightbox', mode: 'boot', name: 'setupActivityImageViewer', expect: 1 },
    { kind: 'fn', feature: 'activity.hover', name: 'createUserInfoPopup', expect: 1 },
  ],
});

export function applyCodePatches(code, file, vmModule) {
  const group = CODE_PATCHES.find((g) => g.file === file);
  if (!group) return { code, applied: [] };
  let out = code;
  const applied = [];
  for (const it of group.items) {
    const expect = it.expect || 1;
    if (it.kind === 'fn') {
      const esc = it.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`(^|\\n)([ \\t]*)(async\\s+)?function\\s+${esc}\\s*\\(([^\\n]*)\\)\\s*\\{`, 'g');
      const matches = [...out.matchAll(re)];
      if (matches.length !== expect) {
        throw new Error(`[gate-patch] ${file} fn ${it.name} (${it.feature}) 命中 ${matches.length} 次，预期 ${expect} 次`);
      }
      const retExpr = it.ret ? ` return ${it.ret};` : ' return;';
      const gateExpr = it.mode === 'boot' ? '(window.__SK_BOOT_ON__ || window.__SK_ON__)' : 'window.__SK_ON__';
      out = out.replace(re, (_m, lead, indent, asyncKw, args) =>
        `${lead}${indent}${asyncKw || ''}function ${it.name}(${args}) {\n${indent}    if (typeof window !== "undefined") { var __skg = ${gateExpr}; if (typeof __skg === "function" && !__skg(${JSON.stringify(it.feature)})) {${retExpr} } }`);
    } else {
      const cnt = out.split(it.find).length - 1;
      if (cnt !== expect) {
        throw new Error(`[gate-patch] ${file} ${it.kind} (${it.feature}) 命中 ${cnt} 次，预期 ${expect} 次：${it.find.slice(0, 60)}`);
      }
      out = out.split(it.find).join(it.rep);
    }
    applied.push(`${it.kind}:${it.feature}`);
  }
  if (vmModule) {
    try { new vmModule.Script(out, { filename: file }); }
    catch (e) { throw new Error(`[gate-patch] ${file} 补丁后语法错误：${e.message}`); }
  }
  return { code: out, applied };
}
