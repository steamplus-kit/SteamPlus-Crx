// Feature gating patches applied to upstream userscripts during chain packaging.
// CSS hide selectors live in @steamplus/core so the document_start bridge shares them directly.
export { HIDE } from '../packages/core/src/hide-selectors.ts';

export const CHAIN_PLAN = [
  ...['libview', 'family', 'wishlist', 'cart', 'market', 'listings', 'badges', 'profile', 'friend',
    'activity', 'workshop', 'points', 'calendar', 'replay', 'review', 'freelib', 'ai', 'steamdb',
    'nexusmods', 'epic', 'ea'].map((m) => ({ module: m, packs: [m] })),
  { module: 'account', packs: ['license', 'spending', 'refund'], splitByPrefix: true },
  { module: 'tagfilter', custom: 'tagfilter' },
  { module: 'registerkey', custom: 'registerkey' },
];

export const CODE_PATCHES = [
  {
    file: 'refund/steam-refund-radar.js',
    items: [
      { kind: 'replace', feature: 'refund.badge', expect: 1, find: 'srrRenderBadges(rows);', rep: 'if (!window.__SK_ON__ || window.__SK_ON__("refund.badge")) srrRenderBadges(rows);' },
      { kind: 'replace', feature: 'refund.summary', expect: 1, find: 'srrRenderSummary(rows);', rep: 'if (!window.__SK_ON__ || window.__SK_ON__("refund.summary")) srrRenderSummary(rows);' },
    ],
  },
  {
    file: 'spending/steam-spending-history-classifier.js',
    items: [
      { kind: 'fn', feature: 'spending.tools', name: 'showYearly', expect: 1 },
    ],
  },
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
  {
    file: 'market/steam-market-enhancer.js',
    items: [
      { kind: 'replace', feature: 'market.summary', expect: 1, find: "if (tab === 'summary') renderSummary(pane);", rep: "if (tab === 'summary' && (!window.__SK_ON__ || window.__SK_ON__('market.summary'))) renderSummary(pane);" },
      { kind: 'replace', feature: 'market.depth', expect: 1, find: "else if (tab === 'orderbook') renderOrderBook(pane);", rep: "else if (tab === 'orderbook' && (!window.__SK_ON__ || window.__SK_ON__('market.depth'))) renderOrderBook(pane);" },
      { kind: 'replace', feature: 'market.batch', expect: 1, find: "if (settings.get('marketBatchButtons')) injectMyListingCheckbox(row, data);", rep: "if (settings.get('marketBatchButtons') && (!window.__SK_ON__ || window.__SK_ON__('market.batch'))) injectMyListingCheckbox(row, data);" },
    ],
  },
  {
    file: 'vendor/Steam-Registerkey-Enhancer.js',
    items: [
      { kind: 'fn', feature: 'registerkey.batch', name: 'startRun', expect: 1 },
      { kind: 'fn', feature: 'registerkey.subid', name: 'subChip', ret: "''", expect: 1 },
    ],
  },
  {
    file: 'activity/steam-activity-modern.js',
    items: [
      { kind: 'fn', feature: 'activity.filter', mode: 'boot', name: 'createFilterBar', expect: 1 },
      { kind: 'fn', feature: 'activity.filter', mode: 'boot', name: 'createSidebarNav', expect: 1 },
      { kind: 'fn', feature: 'activity.waterfall', mode: 'boot', name: 'createWaterfallButton', expect: 1 },
      { kind: 'fn', feature: 'activity.waterfall', name: 'openWaterfallView', expect: 1 },
      { kind: 'fn', feature: 'activity.socialhub', mode: 'boot', name: 'createSocialButton', expect: 1 },
      { kind: 'fn', feature: 'activity.socialhub', mode: 'boot', name: 'createSocialEdgeHandle', expect: 1 },
      { kind: 'fn', feature: 'activity.socialhub', name: 'openSocialCenter', expect: 1 },
      { kind: 'fn', feature: 'activity.gamelib', mode: 'boot', name: 'createLibraryButton', expect: 1 },
      { kind: 'fn', feature: 'activity.gamelib', name: 'openPersonalLibrary', expect: 1 },
      { kind: 'fn', feature: 'activity.layout', mode: 'boot', name: 'createLayoutToggleButton', expect: 1 },
      { kind: 'fn', feature: 'activity.bulklike', mode: 'boot', name: 'createBulkLikeButton', expect: 1 },
      { kind: 'fn', feature: 'activity.bulklike', name: 'bulkLikeToggle', expect: 1 },
      { kind: 'fn', feature: 'activity.lightbox', mode: 'boot', name: 'setupActivityImageViewer', expect: 1 },
      { kind: 'fn', feature: 'activity.hover', name: 'createUserInfoPopup', expect: 1 },
    ],
  },
];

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
        throw new Error(`[gate-patch] ${file} fn ${it.name} (${it.feature}) matched ${matches.length} times, expected ${expect}`);
      }
      const retExpr = it.ret ? ` return ${it.ret};` : ' return;';
      const gateExpr = it.mode === 'boot' ? '(window.__SK_BOOT_ON__ || window.__SK_ON__)' : 'window.__SK_ON__';
      out = out.replace(re, (_m, lead, indent, asyncKw, args) =>
        `${lead}${indent}${asyncKw || ''}function ${it.name}(${args}) {\n${indent}    if (typeof window !== "undefined") { var __skg = ${gateExpr}; if (typeof __skg === "function" && !__skg(${JSON.stringify(it.feature)})) {${retExpr} } }`);
    } else {
      const cnt = out.split(it.find).length - 1;
      if (cnt !== expect) {
        throw new Error(`[gate-patch] ${file} ${it.kind} (${it.feature}) matched ${cnt} times, expected ${expect}: ${it.find.slice(0, 60)}`);
      }
      out = out.split(it.find).join(it.rep);
    }
    applied.push(`${it.kind}:${it.feature}`);
  }
  if (vmModule) {
    try { new vmModule.Script(out, { filename: file }); }
    catch (e) { throw new Error(`[gate-patch] ${file} syntax error after patching: ${e.message}`); }
  }
  return { code: out, applied };
}
