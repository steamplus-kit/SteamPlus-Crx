// Feature-level CSS hide selectors applied when a feature switch is turned off.
// Shared by upstream build patches and the in-page document_start bridge.
export const HIDE: Record<string, string[]> = {
  // Library SGLV (13)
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

  // Family library (6)
  'family.marks': ['.fa-dlc-owned-mark', '.fa-store-badge', '.fa-own-mark', '.fa-lib-badge'],
  'family.panel': ['#familyAnalysisPanel', '[data-fa-plugin-ui="1"]'],
  'family.insight': ['#familyAnalysisPanel [data-fa-tab="value"]', '#familyAnalysisPanel [data-fa-tab="insights"]', '#familyAnalysisPanel [data-fa-tab="heatmap"]', '[data-value-content]'],
  'family.trend': ['#familyAnalysisPanel [data-fa-tab="growth"]', '#familyAnalysisPanel [data-fa-tab="activity"]', '#familyAnalysisPanel [data-fa-tab="playactivity"]', '[data-growth-content]'],
  'family.wishlist': ['#familyAnalysisPanel [data-fa-tab="wishlist"]', '[data-wishlist-content]'],
  'family.share': ['#familyAnalysisPanel [data-fa-tab="share"]', '[data-share-content]'],

  // Wishlist sidebar (9)
  'wishlist.dashboard': ['.swe-kpi-row', '.swe-overview-kpis', '.swe-trend-section', '.swe-heatmap-block', '.swe-content-analytics'],
  'wishlist.tagview': ['.swe-tag-grid', '.swe-cat-list'],
  'wishlist.histlow': ['#swe-hl-bar', '.swe-hl-bar', '#swe-histlow-container', '.swe-histlow-section'],
  'wishlist.decision': ['.swe-hl-card', '.swe-decision-card', '.swe-dc-wrap'],
  'wishlist.links': ['.swe-link-chips', '.swe-ext-chip', '.swe-gl-chip', 'a.swe-link-chip'],
  'wishlist.cart': ['.swe-cart-btns', '.swe-cart-btn', '#swe-sd-cart-btn', '.swe-sd-btn-cart', '.swe-sd-btn-shelf'],
  'wishlist.manage': ['#swe-manage-btn', '.swe-batch-toolbar', '.swe-mg-wrap'],
  'wishlist.rank': ['.swe-content-leaderboard', '.swe-lb-body', '.swe-lb-head'],
  'wishlist.region': ['.swe-rc', '.swe-rc-row'],

  // Wishlist page inline (3)
  'wishlisthelper.filter': ['#swh-filter-button', '#swh-root', '#swh-dialog'],

  // Tag filter & registerkey
  'tagfilter.library': ['.stf-top'],
  'tagfilter.wishlist': ['.stf-top'],
  'registerkey.batch': ['#srk-start', '#srk-stop'],
  'registerkey.subid': ['.srk-sub-chip'],
  'registerkey.reason': ['.srk-why'],
  'registerkey.export': ['#srk-csv', '#srk-json', '#srk-txt'],

  // Account: license / spending / refund
  'license.classify': ['.slc-panel', '#slc-dt-wrap', '.slc-analysis-panels'],
  'license.delisted': ['[class*="slc-dlst"]'],
  'license.bulk': ['#slc-redeem-modal'],
  'spending.classify': ['#steam-wallet-history-filter'],
  'spending.tools': ['.shc-primary-currency-hint', '.shc-ybar', '#shc-ybar-tip', '.shc-year-btn'],
  'refund.badge': ['.srr-badge'],
  'refund.summary': ['#srr_summary'],

  // Cart (4)
  'cart.cny': ['.sce-cny', '.sce-row-cny'],
  'cart.countdown': ['.sce-tag.is-dl'],
  'cart.region': ['.sce-tag.is-reg', '.sce-tag.is-own', '.sce-s-regions', '.sce-regions'],
  'cart.shelf': ['.sce-holdbar', '.sce-shelve-btn', '.sce-panel', '.sce-shelf-count'],

  // Market (5)
  'market.summary': ['#sme-tab-summary', '.sme-summary-pane'],
  'market.relist': ['.sme-relist-section', '.sme-relist-btn', '#sme-tab-relist'],
  'market.depth': ['.sme-cn-book-price', '.sme-ob-variant-price', '.sme-spread-box', '#sme-tab-orderbook'],
  'market.batch': ['.sme-ml-check', '.sme-batch-check', '.sme-batch-toolbar'],
  'market.convert': ['.sme-ref-price', '.sme-ref-net', '.sme-order-cny'],

  // Listings / badges / profile / friend / activity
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

  // Activity / workshop / points / calendar / replay / review
  'activity.filter': ['#sf-filter-bar', '.sf-filter-bar', '#sf-sidebar-nav', '#sf-sidebar-overlay'],
  'activity.waterfall': ['#sf-waterfall-btn', '#sf-wf-overlay'],
  'activity.socialhub': ['#sf-social-btn', '#sf-ssc-edge', '#ssc-root'],
  'activity.gamelib': ['#sf-library-btn'],
  'activity.layout': ['#sf-layout-btn'],
  'activity.bulklike': ['#sf-bulk-like-btn', '#sf-bulk-like-panel'],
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

  // Freelib / AI / SteamDB / Nexus Mods / Epic / EA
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
