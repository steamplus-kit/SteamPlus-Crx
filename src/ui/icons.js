// 精美彩色 SVG 图标库（25 功能模块 + 25 页面规则 + 通用 UI 图标）。
// 以 data:image/svg+xml 背景图方式渲染在 <span> 上：兼容极简假 DOM（仅用 createElement/setAttribute），无需 innerHTML。
import { MODULE_THEME } from './module-meta.js';

const wrap = (inner, c1 = '#38bdf8', c2 = '#0ea5e9') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>${inner}</svg>`;

const modBody = {
  libview: '<rect x="2.8" y="4" width="18.4" height="16" rx="3" fill="url(#g)" fill-opacity=".16" stroke="url(#g)" stroke-width="1.6"/><path d="M3 8.3h18" stroke="url(#g)" stroke-width="1.5"/><rect x="6" y="11" width="3.6" height="5.6" rx="1" fill="url(#g)"/><path d="M12.5 16.5v-3M16 16.5v-5" stroke="#e0f2fe" stroke-width="1.8" stroke-linecap="round"/>',
  family: '<circle cx="8" cy="8" r="2.8" fill="url(#g)" fill-opacity=".3" stroke="url(#g)" stroke-width="1.6"/><circle cx="16.5" cy="8.5" r="2.3" stroke="url(#g)" stroke-width="1.5"/><path d="M3 19c.4-3.2 2.3-5 5-5s4.6 1.8 5 5M13.5 18.5c.4-2.2 1.5-3.4 3-3.4 1.8 0 3.8 1.1 4.5 3.4" stroke="url(#g)" stroke-width="1.7" stroke-linecap="round"/>',
  wishlist: '<path d="M12 3.2l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.4l-5.2 2.8 1-5.8-4.2-4.1 5.8-.8z" fill="url(#g)" fill-opacity=".22" stroke="url(#g)" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.5 11.5l1.7 1.7 3.4-3.4" stroke="#ede9fe" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
  wishlistpage: '<rect x="3" y="4.5" width="18" height="15" rx="2.6" stroke="url(#g)" stroke-width="1.6" fill="url(#g)" fill-opacity=".12"/><path d="M7.5 9.5h5M7.5 13h3.5" stroke="#c7d2fe" stroke-width="1.6" stroke-linecap="round"/><path d="M15.5 11.5l1.1 2.2 2.4.3-1.8 1.7.5 2.4" stroke="url(#g)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
  tagfilter: '<path d="M3.5 11.5V5.8A1.8 1.8 0 015.3 4h5.7l8 8-7 7-8.5-7.5z" fill="url(#g)" fill-opacity=".2" stroke="url(#g)" stroke-width="1.6" stroke-linejoin="round"/><circle cx="7.6" cy="8.2" r="1.3" fill="url(#g)"/><path d="M13 11.5l3 3" stroke="#ccfbf1" stroke-width="1.6" stroke-linecap="round"/>',
  account: '<rect x="3" y="5" width="18" height="14.5" rx="2.6" fill="url(#g)" fill-opacity=".15" stroke="url(#g)" stroke-width="1.6"/><path d="M3 9.5h18" stroke="url(#g)" stroke-width="1.5"/><circle cx="15.5" cy="14" r="2" fill="url(#g)" fill-opacity=".35" stroke="url(#g)" stroke-width="1.2"/><path d="M6.5 13.2h4M6.5 16h2.8" stroke="#d1fae5" stroke-width="1.5" stroke-linecap="round"/>',
  registerkey: '<circle cx="8" cy="12" r="4.2" fill="url(#g)" fill-opacity=".2" stroke="url(#g)" stroke-width="1.7"/><circle cx="8" cy="12" r="1.3" fill="url(#g)"/><path d="M12.2 12H20M17.2 12v3M20 12v2.2" stroke="url(#g)" stroke-width="1.9" stroke-linecap="round"/>',
  cart: '<path d="M3 4.5h2.2l2.2 10.3h10.6l1.8-7.3H6.2" stroke="url(#g)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="19" r="1.5" fill="url(#g)"/><circle cx="16.5" cy="19" r="1.5" fill="url(#g)"/><path d="M12.5 10v3M11 11.5h3" stroke="#ffedd5" stroke-width="1.4" stroke-linecap="round"/>',
  market: '<path d="M3.5 5h17l-1.2 5.5a3 3 0 01-5.3.6 3 3 0 01-4 0 3 3 0 01-5.3-.6z" fill="url(#g)" fill-opacity=".18" stroke="url(#g)" stroke-width="1.5" stroke-linejoin="round"/><path d="M5 13.5V19a1 1 0 001 1h12a1 1 0 001-1v-5.5M9.5 20v-4.5h5V20" stroke="url(#g)" stroke-width="1.5" stroke-linecap="round"/>',
  listings: '<rect x="3" y="4" width="18" height="4.2" rx="1.5" fill="url(#g)" fill-opacity=".35" stroke="url(#g)" stroke-width="1.4"/><rect x="3" y="10" width="18" height="4.2" rx="1.5" fill="url(#g)" fill-opacity=".2" stroke="url(#g)" stroke-width="1.4"/><rect x="3" y="16" width="18" height="4" rx="1.5" stroke="url(#g)" stroke-width="1.4"/><path d="M6 6.1h4M6 12.1h4M6 18h4" stroke="#e0f2fe" stroke-width="1.3" stroke-linecap="round"/>',
  badges: '<circle cx="12" cy="9.5" r="6" fill="url(#g)" fill-opacity=".2" stroke="url(#g)" stroke-width="1.6"/><path d="M8.2 14.3L6.5 20l5.5-2 5.5 2-1.7-5.7" fill="url(#g)" fill-opacity=".28" stroke="url(#g)" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 6.8l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z" fill="url(#g)"/>',
  profile: '<circle cx="12" cy="12" r="9" fill="url(#g)" fill-opacity=".12" stroke="url(#g)" stroke-width="1.5"/><circle cx="12" cy="9.5" r="2.8" fill="url(#g)" fill-opacity=".4" stroke="url(#g)" stroke-width="1.4"/><path d="M6.8 18.3c.8-2.5 2.7-3.8 5.2-3.8s4.4 1.3 5.2 3.8" stroke="url(#g)" stroke-width="1.6" stroke-linecap="round"/>',
  friend: '<circle cx="9" cy="8.5" r="3" fill="url(#g)" fill-opacity=".25" stroke="url(#g)" stroke-width="1.6"/><path d="M3.5 19c.5-3.4 2.6-5.2 5.5-5.2s5 1.8 5.5 5.2" stroke="url(#g)" stroke-width="1.7" stroke-linecap="round"/><path d="M17.5 8.5v5M15 11h5" stroke="#bbf7d0" stroke-width="1.8" stroke-linecap="round"/>',
  activity: '<path d="M3.5 12h3.2l2.3-5.5 4 11 2.3-5.5h5.2" stroke="url(#g)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="9.2" stroke="url(#g)" stroke-width="1.2" stroke-opacity=".35"/>',
  workshop: '<path d="M14.8 4.2a4.6 4.6 0 00-5.4 5.9L4.2 15.3a2.3 2.3 0 003.3 3.3l5.2-5.2a4.6 4.6 0 005.9-5.4l-3 2-2.4-.7-.7-2.4z" fill="url(#g)" fill-opacity=".22" stroke="url(#g)" stroke-width="1.5" stroke-linejoin="round"/><circle cx="6.6" cy="17.2" r=".8" fill="url(#g)"/>',
  points: '<path d="M7 4h10l4 5.2-9 11-9-11z" fill="url(#g)" fill-opacity=".2" stroke="url(#g)" stroke-width="1.6" stroke-linejoin="round"/><path d="M3 9.2h18M12 20.2L9.2 9.2 10.5 4M12 20.2l2.8-11L13.5 4" stroke="url(#g)" stroke-width="1.2" stroke-opacity=".7"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2.6" fill="url(#g)" fill-opacity=".14" stroke="url(#g)" stroke-width="1.6"/><path d="M3 10h18M8 3v4M16 3v4" stroke="url(#g)" stroke-width="1.7" stroke-linecap="round"/><rect x="7" y="13" width="3.2" height="3" rx=".8" fill="url(#g)"/><rect x="13.8" y="13" width="3.2" height="3" rx=".8" fill="url(#g)" fill-opacity=".45"/>',
  replay: '<circle cx="12" cy="12" r="8.8" stroke="url(#g)" stroke-width="1.6" stroke-dasharray="2.4 2.4"/><path d="M12 6.8l1.5 3.1 3.4.5-2.5 2.4.6 3.4-3-1.6-3 1.6.6-3.4-2.5-2.4 3.4-.5z" fill="url(#g)"/>',
  review: '<path d="M4 4.5h16v12H9l-4.5 3.5v-15.5z" fill="url(#g)" fill-opacity=".16" stroke="url(#g)" stroke-width="1.6" stroke-linejoin="round"/><path d="M7.5 9h9M7.5 12.2h5.5" stroke="#fef08a" stroke-width="1.6" stroke-linecap="round"/>',
  freelib: '<rect x="3.5" y="8" width="17" height="12.5" rx="2.4" fill="url(#g)" fill-opacity=".18" stroke="url(#g)" stroke-width="1.6"/><path d="M2.5 8h19M12 8v12.5" stroke="url(#g)" stroke-width="1.6"/><path d="M12 8c-2 0-4.2-.6-4.2-2.4C7.8 4.2 10 4 12 8zM12 8c2 0 4.2-.6 4.2-2.4 0-1.4-2.2-1.6-4.2 2.4z" fill="url(#g)" fill-opacity=".4" stroke="url(#g)" stroke-width="1.3"/>',
  ai: '<path d="M11 3.5l1.6 4.6 4.6 1.6-4.6 1.6L11 16l-1.6-4.7-4.6-1.6 4.6-1.6z" fill="url(#g)" fill-opacity=".35" stroke="url(#g)" stroke-width="1.4" stroke-linejoin="round"/><path d="M18.5 14l.9 2.5 2.5.9-2.5.9-.9 2.5-.9-2.5-2.5-.9 2.5-.9z" fill="url(#g)"/><circle cx="19" cy="4.5" r="1.4" fill="url(#g)"/>',
  steamdb: '<ellipse cx="12" cy="5.5" rx="7.5" ry="3" fill="url(#g)" fill-opacity=".3" stroke="url(#g)" stroke-width="1.5"/><path d="M4.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" stroke="url(#g)" stroke-width="1.5"/>',
  nexusmods: '<path d="M12 3l8 3v6c0 4.6-3.2 7.8-8 9-4.8-1.2-8-4.4-8-9V6z" fill="url(#g)" fill-opacity=".2" stroke="url(#g)" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.5 15.5V8.5l7 7V8.5" stroke="url(#g)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  epic: '<path d="M6 3.5h12a1.5 1.5 0 011.5 1.5v14l-7.5-2.5L4.5 19V5A1.5 1.5 0 016 3.5z" fill="url(#g)" fill-opacity=".2" stroke="url(#g)" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8h6M9 11h4M9 14h3" stroke="#cffafe" stroke-width="1.6" stroke-linecap="round"/>',
  ea: '<rect x="3" y="4" width="18" height="16" rx="4" fill="url(#g)" fill-opacity=".16" stroke="url(#g)" stroke-width="1.6"/><path d="M7 15l2.5-6 2.5 6M8 13h3M13.5 9H17M13.5 11.5H16M13.5 15H17" stroke="url(#g)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
};

const PAGE_ICONS = {
  'store.home': '<path d="M3 10l9-6.5 9 6.5" stroke="url(#g)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 8.5V19a1 1 0 001 1h11a1 1 0 001-1V8.5M10 20v-5.5h4V20" stroke="url(#g)" stroke-width="1.6" stroke-linejoin="round"/>',
  'store.app': '<rect x="2.5" y="7" width="19" height="10.5" rx="5.2" fill="url(#g)" fill-opacity=".18" stroke="url(#g)" stroke-width="1.6"/><path d="M7.5 10v4.5M5.2 12.2h4.6" stroke="url(#g)" stroke-width="1.6" stroke-linecap="round"/><circle cx="15.5" cy="10.8" r="1" fill="url(#g)"/><circle cx="17.8" cy="13.2" r="1" fill="url(#g)"/>',
  'store.wishlist': modBody.wishlist,
  'store.licenses': '<rect x="5" y="10" width="14" height="10.5" rx="2.2" fill="url(#g)" fill-opacity=".2" stroke="url(#g)" stroke-width="1.6"/><path d="M8 10V7a4 4 0 018 0v3" stroke="url(#g)" stroke-width="1.7" stroke-linecap="round"/><circle cx="12" cy="14.5" r="1.4" fill="url(#g)"/><path d="M12 15.5v2" stroke="url(#g)" stroke-width="1.5" stroke-linecap="round"/>',
  'store.history': '<path d="M6 3.5h12v17l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4z" fill="url(#g)" fill-opacity=".16" stroke="url(#g)" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8h6M9 11.5h6M9 15h3.5" stroke="url(#g)" stroke-width="1.5" stroke-linecap="round"/>',
  'store.registerkey': modBody.registerkey,
  'store.cart': modBody.cart,
  'store.checkout': '<rect x="2.8" y="5" width="18.4" height="14" rx="2.5" fill="url(#g)" fill-opacity=".16" stroke="url(#g)" stroke-width="1.6"/><path d="M3 9.5h18M6.5 14.5h4" stroke="url(#g)" stroke-width="1.6" stroke-linecap="round"/><path d="M14.5 15l1.3 1.3 2.7-2.8" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
  'store.points': modBody.points,
  'store.calendar': modBody.calendar,
  'store.replay': modBody.replay,
  'market': modBody.market,
  'market.listings': modBody.listings,
  'inventory': '<path d="M4 8l8-4 8 4v8l-8 4-8-4z" fill="url(#g)" fill-opacity=".18" stroke="url(#g)" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 8l8 4 8-4M12 12v8M8 6l8 4" stroke="url(#g)" stroke-width="1.5" stroke-linejoin="round"/>',
  'tradeoffer': '<path d="M4 9h14M14 5.5L17.5 9 14 12.5M20 15H6M10 11.5L6.5 15l3.5 3.5" stroke="url(#g)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  'badges': modBody.badges,
  'friends': '<circle cx="8.5" cy="8.5" r="3" fill="url(#g)" fill-opacity=".25" stroke="url(#g)" stroke-width="1.6"/><circle cx="16.5" cy="9.5" r="2.3" stroke="url(#g)" stroke-width="1.4"/><path d="M3 19.5c.5-3.6 2.6-5.5 5.5-5.5s5 1.9 5.5 5.5M14.5 19c.4-2.6 1.7-4 3.3-4 1.4 0 2.8.9 3.2 3" stroke="url(#g)" stroke-width="1.6" stroke-linecap="round"/>',
  'activity': modBody.activity,
  'workshop': modBody.workshop,
  'profile': modBody.profile,
  'steamdb': modBody.steamdb,
  'nexusmods': modBody.nexusmods,
  'epic': modBody.epic,
  'ea': modBody.ea,
  'keylol': '<path d="M4 5h16a1 1 0 011 1v11a1 1 0 01-1 1H9l-4.5 3v-3H4a1 1 0 01-1-1V6a1 1 0 011-1z" fill="url(#g)" fill-opacity=".18" stroke="url(#g)" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 9h10M7 12.5h6" stroke="url(#g)" stroke-width="1.6" stroke-linecap="round"/>',
};

const UI_ICONS = {
  search: (c) => `<circle cx="10.8" cy="10.8" r="6.3" stroke="${c}" stroke-width="2"/><path d="M15.5 15.5L20.5 20.5" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/>`,
  modules: (c) => `<rect x="3.5" y="3.5" width="7" height="7" rx="2" fill="${c}" fill-opacity=".28" stroke="${c}" stroke-width="1.7"/><rect x="13.5" y="3.5" width="7" height="7" rx="2" stroke="${c}" stroke-width="1.7"/><rect x="3.5" y="13.5" width="7" height="7" rx="2" stroke="${c}" stroke-width="1.7"/><rect x="13.5" y="13.5" width="7" height="7" rx="2" fill="${c}" fill-opacity=".28" stroke="${c}" stroke-width="1.7"/>`,
  split: (c) => `<rect x="3" y="4" width="18" height="16" rx="2.5" stroke="${c}" stroke-width="1.7"/><path d="M9.5 4v16" stroke="${c}" stroke-width="1.7"/><path d="M12.5 8.5H17M12.5 12H17M12.5 15.5h3" stroke="${c}" stroke-width="1.5" stroke-linecap="round"/>`,
  grid: (c) => `<rect x="3" y="3" width="8" height="8" rx="1.8" stroke="${c}" stroke-width="1.7"/><rect x="13" y="3" width="8" height="8" rx="1.8" stroke="${c}" stroke-width="1.7"/><rect x="3" y="13" width="8" height="8" rx="1.8" stroke="${c}" stroke-width="1.7"/><rect x="13" y="13" width="8" height="8" rx="1.8" stroke="${c}" stroke-width="1.7"/>`,
  cursor: (c) => `<path d="M5.5 3.5l14 6.2-6.2 2.6-2.6 6.2z" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="1.8" stroke-linejoin="round"/>`,
  window: (c) => `<rect x="3" y="4.5" width="18" height="15" rx="2.5" stroke="${c}" stroke-width="1.8"/><path d="M3 9h18" stroke="${c}" stroke-width="1.6"/><circle cx="6.3" cy="6.8" r=".8" fill="${c}"/><circle cx="9" cy="6.8" r=".8" fill="${c}"/>`,
  info: (c) => `<circle cx="12" cy="12" r="9" stroke="${c}" stroke-width="1.8"/><path d="M12 11v5.5" stroke="${c}" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="7.5" r="1.2" fill="${c}"/>`,
  layers: (c) => `<path d="M12 3.5l9 4.8-9 4.8-9-4.8z" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="1.7" stroke-linejoin="round"/><path d="M3 12.5l9 4.8 9-4.8M3 16.5l9 4.8 9-4.8" stroke="${c}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`,
  bolt: (c) => `<path d="M13.2 2.8L4.5 13.5h6.3L10.8 21.2l8.7-10.7h-6.3z" fill="${c}" fill-opacity=".28" stroke="${c}" stroke-width="1.7" stroke-linejoin="round"/>`,
  pulse: (c) => `<path d="M2.5 12h4.3l2.4-6 4.6 12 2.6-6h5.1" stroke="${c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`,
  users: (c) => `<circle cx="9" cy="8" r="3.2" stroke="${c}" stroke-width="1.8"/><path d="M3 19.5c.5-3.5 2.8-5.5 6-5.5s5.5 2 6 5.5" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/><path d="M16 5.5a3 3 0 010 5.8M17.5 14.5c2 .7 3.1 2.3 3.5 5" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>`,
  globe: (c) => `<circle cx="12" cy="12" r="9" stroke="${c}" stroke-width="1.7"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3z" stroke="${c}" stroke-width="1.5"/>`,
  expand: (c) => `<path d="M4 9l8-5 8 5M4 15l8 5 8-5" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`,
  collapse: (c) => `<path d="M4 5l8 5 8-5M4 19l8-5 8 5" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`,
  chevron: (c) => `<path d="M9 5l7 7-7 7" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  close: (c) => `<path d="M6 6l12 12M18 6L6 18" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`,
  check: (c) => `<path d="M4.5 12.5l5 5 10-11" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  rows: (c) => `<rect x="3.5" y="4" width="3" height="3" rx="0.8" fill="${c}"/><path d="M9.5 5.5h11" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/><rect x="3.5" y="10.5" width="3" height="3" rx="0.8" fill="${c}"/><path d="M9.5 12h11" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/><rect x="3.5" y="17" width="3" height="3" rx="0.8" fill="${c}"/><path d="M9.5 18.5h11" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/>`,
};

export function svgUri(svg) { return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`; }

function makeImg(doc, svg, px, extraCls = '') {
  const el = doc.createElement('span');
  el.setAttribute('class', `svg-ico ${extraCls}`.trim());
  el.setAttribute('style', `display:inline-block;flex:none;width:${px}px;height:${px}px;background-repeat:no-repeat;background-position:center;background-size:contain;background-image:${svgUri(svg)}`);
  el.setAttribute('aria-hidden', 'true');
  return el;
}

/** 模块彩色图标（透明底，放在图标座内使用） */
export function moduleIcon(doc, id, px = 20) {
  const t = MODULE_THEME[id] || MODULE_THEME.libview;
  const body = modBody[id] || modBody.libview;
  return makeImg(doc, wrap(body, t.c1, t.c2), px, 'mico-img');
}

/** 模块圆角渐变图标座（boxPx 为外框尺寸，iconPx 为内部图标尺寸） */
export function moduleIconBox(doc, id, boxPx = 38, iconPx = 22, styleText = '') {
  const s = doc.createElement('span');
  s.setAttribute('class', 'mico-box');
  s.setAttribute('style', `${styleText}${styleText && !styleText.endsWith(';') ? ';' : ''}width:${boxPx}px;height:${boxPx}px;flex:none;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;`);
  s.appendChild(moduleIcon(doc, id, iconPx));
  return s;
}

export function pageIcon(doc, pageId, px = 18) {
  const body = PAGE_ICONS[pageId] || PAGE_ICONS['store.home'];
  const domainColor = pageId && pageId.startsWith('store') ? ['#38bdf8', '#0284c7'] : pageId && ['market', 'market.listings', 'inventory', 'tradeoffer', 'badges', 'friends', 'activity', 'workshop', 'profile'].includes(pageId) ? ['#4ade80', '#16a34a'] : ['#a78bfa', '#7c3aed'];
  return makeImg(doc, wrap(body, domainColor[0], domainColor[1]), px, 'pico-img');
}

export function pageIconBox(doc, pageId, boxPx = 34, iconPx = 20) {
  const isStore = pageId && pageId.startsWith('store');
  const rgb = isStore ? '56,189,248' : pageId && ['market', 'market.listings', 'inventory', 'tradeoffer', 'badges', 'friends', 'activity', 'workshop', 'profile'].includes(pageId) ? '74,222,128' : '167,139,250';
  const s = doc.createElement('span');
  s.setAttribute('class', 'mico-box');
  s.setAttribute('style', `width:${boxPx}px;height:${boxPx}px;flex:none;display:inline-flex;align-items:center;justify-content:center;border-radius:${Math.round(boxPx * 0.3)}px;background:linear-gradient(135deg,rgba(${rgb},.22),rgba(${rgb},.06));border:1px solid rgba(${rgb},.3);box-sizing:border-box;`);
  s.appendChild(pageIcon(doc, pageId, iconPx));
  return s;
}

export function uiIcon(doc, name, px = 16, color = '#94a3b8') {
  const fn = UI_ICONS[name] || UI_ICONS.info;
  return makeImg(doc, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">${fn(color)}</svg>`, px, 'uico-img');
}
