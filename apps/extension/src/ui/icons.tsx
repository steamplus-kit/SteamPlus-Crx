// Pure SolidJS SVG icon components for all 35 modules, 32 page rules, and common UI controls.
import { MODULE_THEME, hexToRgb } from '@steamplus/core';

const wrapSvg = (inner: string, c1 = '#38bdf8', c2 = '#0ea5e9') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>${inner}</svg>`;

const MOD_BODY = {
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
  cloud: '<path d="M6.5 18.5h11a4 4 0 00.5-7.96A5.5 5.5 0 007.2 9.1 3.8 3.8 0 006.5 18.5z" fill="url(#g)" fill-opacity=".2" stroke="url(#g)" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 11.5v5m0 0l-2-2m2 2l2-2" stroke="#e0f2fe" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
  guide: '<path d="M4.5 4.5h6a2 2 0 012 2v13a1.5 1.5 0 00-1.5-1.5H4.5v-13.5zm15 0h-6a2 2 0 00-2 2v13a1.5 1.5 0 011.5-1.5h6.5v-13.5z" fill="url(#g)" fill-opacity=".18" stroke="url(#g)" stroke-width="1.5" stroke-linejoin="round"/>',
  showcase: '<rect x="3" y="4.5" width="18" height="15" rx="2.6" fill="url(#g)" fill-opacity=".16" stroke="url(#g)" stroke-width="1.6"/><circle cx="8.5" cy="9.5" r="1.6" fill="url(#g)"/><path d="M4 17l4.5-4.2 3.5 3.2 3-2.8 5 4.3" stroke="url(#g)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
  collection: '<rect x="3.5" y="4" width="7" height="7" rx="1.6" fill="url(#g)" fill-opacity=".25" stroke="url(#g)" stroke-width="1.5"/><rect x="13.5" y="4" width="7" height="7" rx="1.6" stroke="url(#g)" stroke-width="1.5"/><rect x="3.5" y="13" width="7" height="7" rx="1.6" stroke="url(#g)" stroke-width="1.5"/><rect x="13.5" y="13" width="7" height="7" rx="1.6" fill="url(#g)" fill-opacity=".25" stroke="url(#g)" stroke-width="1.5"/>',
  notes: '<rect x="4.5" y="3.5" width="15" height="17" rx="2.4" fill="url(#g)" fill-opacity=".16" stroke="url(#g)" stroke-width="1.6"/><path d="M8 8.5h8M8 12h8M8 15.5h5" stroke="url(#g)" stroke-width="1.6" stroke-linecap="round"/>',
  inventory: '<path d="M4 8l8-4 8 4v8l-8 4-8-4z" fill="url(#g)" fill-opacity=".18" stroke="url(#g)" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 8l8 4 8-4M12 12v8" stroke="url(#g)" stroke-width="1.5" stroke-linejoin="round"/>',
  sonkwo: '<circle cx="12" cy="13" r="6.5" fill="url(#g)" fill-opacity=".2" stroke="url(#g)" stroke-width="1.6"/><path d="M12 6.5c0-2 1.5-3 3.2-3-.2 1.8-1.2 3-3.2 3z" fill="url(#g)"/><path d="M9.5 13l1.8 1.8 3.4-3.4" stroke="#ffedd5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
  psplus: '<path d="M10 5v14M5 10h10M16 14v5M13.5 16.5h5" stroke="url(#g)" stroke-width="2" stroke-linecap="round"/>',
  tidy: '<path d="M5 6h14M8 6V4.5a1 1 0 011-1h6a1 1 0 011 1V6m1.5 0l-.8 12.5a1.5 1.5 0 01-1.5 1.5H7.8a1.5 1.5 0 01-1.5-1.5L5.5 6" fill="url(#g)" fill-opacity=".16" stroke="url(#g)" stroke-width="1.6" stroke-linecap="round"/>',
  keyscan: '<circle cx="8.5" cy="12" r="3.8" fill="url(#g)" fill-opacity=".22" stroke="url(#g)" stroke-width="1.6"/><path d="M12.3 12H20m-2.5 0v2.6M20 12v2" stroke="url(#g)" stroke-width="1.8" stroke-linecap="round"/><path d="M4 5.5V4h2M18 4h2v1.5M4 18.5V20h2M18 20h2v-1.5" stroke="url(#g)" stroke-width="1.4" stroke-linecap="round"/>',
};

const PAGE_ICONS: Record<string, string> = {
  'store.home': '<path d="M3 10l9-6.5 9 6.5" stroke="url(#g)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 8.5V19a1 1 0 001 1h11a1 1 0 001-1V8.5M10 20v-5.5h4V20" stroke="url(#g)" stroke-width="1.6" stroke-linejoin="round"/>',
  'store.app': '<rect x="2.5" y="7" width="19" height="10.5" rx="5.2" fill="url(#g)" fill-opacity=".18" stroke="url(#g)" stroke-width="1.6"/><path d="M7.5 10v4.5M5.2 12.2h4.6" stroke="url(#g)" stroke-width="1.6" stroke-linecap="round"/><circle cx="15.5" cy="10.8" r="1" fill="url(#g)"/><circle cx="17.8" cy="13.2" r="1" fill="url(#g)"/>',
  'store.wishlist': MOD_BODY.wishlist,
  'store.licenses': '<rect x="5" y="10" width="14" height="10.5" rx="2.2" fill="url(#g)" fill-opacity=".2" stroke="url(#g)" stroke-width="1.6"/><path d="M8 10V7a4 4 0 018 0v3" stroke="url(#g)" stroke-width="1.7" stroke-linecap="round"/><circle cx="12" cy="14.5" r="1.4" fill="url(#g)"/><path d="M12 15.5v2" stroke="url(#g)" stroke-width="1.5" stroke-linecap="round"/>',
  'store.history': '<path d="M6 3.5h12v17l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4z" fill="url(#g)" fill-opacity=".16" stroke="url(#g)" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8h6M9 11.5h6M9 15h3.5" stroke="url(#g)" stroke-width="1.5" stroke-linecap="round"/>',
  'store.registerkey': MOD_BODY.registerkey,
  'store.cart': MOD_BODY.cart,
  'store.checkout': '<rect x="2.8" y="5" width="18.4" height="14" rx="2.5" fill="url(#g)" fill-opacity=".16" stroke="url(#g)" stroke-width="1.6"/><path d="M3 9.5h18M6.5 14.5h4" stroke="url(#g)" stroke-width="1.6" stroke-linecap="round"/><path d="M14.5 15l1.3 1.3 2.7-2.8" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
  'store.points': MOD_BODY.points,
  'store.calendar': MOD_BODY.calendar,
  'store.replay': MOD_BODY.replay,
  'store.cloud': MOD_BODY.cloud,
  market: MOD_BODY.market,
  'market.listings': MOD_BODY.listings,
  inventory: MOD_BODY.inventory,
  tradeoffer: '<path d="M4 9h14M14 5.5L17.5 9 14 12.5M20 15H6M10 11.5L6.5 15l3.5 3.5" stroke="url(#g)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  badges: MOD_BODY.badges,
  friends: MOD_BODY.friend,
  activity: MOD_BODY.activity,
  workshop: MOD_BODY.workshop,
  profile: MOD_BODY.profile,
  'community.guide': MOD_BODY.guide,
  'community.group': MOD_BODY.family,
  'community.any': MOD_BODY.profile,
  steamdb: MOD_BODY.steamdb,
  nexusmods: MOD_BODY.nexusmods,
  epic: MOD_BODY.epic,
  ea: MOD_BODY.ea,
  sonkwo: MOD_BODY.sonkwo,
  keyshop: MOD_BODY.keyscan,
  givee: MOD_BODY.tidy,
  keylol: '<path d="M4 5h16a1 1 0 011 1v11a1 1 0 01-1 1H9l-4.5 3v-3H4a1 1 0 01-1-1V6a1 1 0 011-1z" fill="url(#g)" fill-opacity=".18" stroke="url(#g)" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 9h10M7 12.5h6" stroke="url(#g)" stroke-width="1.6" stroke-linecap="round"/>',
};

export type UiIconName =
  | 'search' | 'modules' | 'grid' | 'cursor' | 'window' | 'info'
  | 'layers' | 'bolt' | 'pulse' | 'users' | 'globe' | 'chevron'
  | 'close' | 'check' | 'rows' | 'refresh' | 'help' | 'settings'
  | 'sun' | 'moon' | 'shield' | 'external';

const UI_ICON_PATHS: Record<UiIconName, (c: string) => string> = {
  search: (c) => `<circle cx="10.8" cy="10.8" r="6.3" stroke="${c}" stroke-width="2"/><path d="M15.5 15.5L20.5 20.5" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/>`,
  modules: (c) => `<rect x="3.5" y="3.5" width="7" height="7" rx="2" fill="${c}" fill-opacity=".24" stroke="${c}" stroke-width="1.7"/><rect x="13.5" y="3.5" width="7" height="7" rx="2" stroke="${c}" stroke-width="1.7"/><rect x="3.5" y="13.5" width="7" height="7" rx="2" stroke="${c}" stroke-width="1.7"/><rect x="13.5" y="13.5" width="7" height="7" rx="2" fill="${c}" fill-opacity=".24" stroke="${c}" stroke-width="1.7"/>`,
  grid: (c) => `<rect x="3" y="3" width="8" height="8" rx="1.8" stroke="${c}" stroke-width="1.7"/><rect x="13" y="3" width="8" height="8" rx="1.8" stroke="${c}" stroke-width="1.7"/><rect x="3" y="13" width="8" height="8" rx="1.8" stroke="${c}" stroke-width="1.7"/><rect x="13" y="13" width="8" height="8" rx="1.8" stroke="${c}" stroke-width="1.7"/>`,
  cursor: (c) => `<path d="M5.5 3.5l14 6.2-6.2 2.6-2.6 6.2z" fill="${c}" fill-opacity=".24" stroke="${c}" stroke-width="1.8" stroke-linejoin="round"/>`,
  window: (c) => `<rect x="3" y="4.5" width="18" height="15" rx="2.5" stroke="${c}" stroke-width="1.8"/><path d="M3 9h18" stroke="${c}" stroke-width="1.6"/><circle cx="6.3" cy="6.8" r=".8" fill="${c}"/><circle cx="9" cy="6.8" r=".8" fill="${c}"/>`,
  info: (c) => `<circle cx="12" cy="12" r="9" stroke="${c}" stroke-width="1.8"/><path d="M12 11v5.5" stroke="${c}" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="7.5" r="1.2" fill="${c}"/>`,
  layers: (c) => `<path d="M12 3.5l9 4.8-9 4.8-9-4.8z" fill="${c}" fill-opacity=".24" stroke="${c}" stroke-width="1.7" stroke-linejoin="round"/><path d="M3 12.5l9 4.8 9-4.8M3 16.5l9 4.8 9-4.8" stroke="${c}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`,
  bolt: (c) => `<path d="M13.2 2.8L4.5 13.5h6.3L10.8 21.2l8.7-10.7h-6.3z" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="1.7" stroke-linejoin="round"/>`,
  pulse: (c) => `<path d="M2.5 12h4.3l2.4-6 4.6 12 2.6-6h5.1" stroke="${c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`,
  users: (c) => `<circle cx="9" cy="8" r="3.2" stroke="${c}" stroke-width="1.8"/><path d="M3 19.5c.5-3.5 2.8-5.5 6-5.5s5.5 2 6 5.5" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/><path d="M16 5.5a3 3 0 010 5.8M17.5 14.5c2 .7 3.1 2.3 3.5 5" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>`,
  globe: (c) => `<circle cx="12" cy="12" r="9" stroke="${c}" stroke-width="1.7"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3z" stroke="${c}" stroke-width="1.5"/>`,
  chevron: (c) => `<path d="M9 5l7 7-7 7" stroke="${c}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`,
  close: (c) => `<path d="M6 6l12 12M18 6L6 18" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`,
  check: (c) => `<path d="M4.5 12.5l5 5 10-11" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  rows: (c) => `<rect x="3.5" y="4" width="3" height="3" rx="0.8" fill="${c}"/><path d="M9.5 5.5h11" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/><rect x="3.5" y="10.5" width="3" height="3" rx="0.8" fill="${c}"/><path d="M9.5 12h11" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/><rect x="3.5" y="17" width="3" height="3" rx="0.8" fill="${c}"/><path d="M9.5 18.5h11" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/>`,
  refresh: (c) => `<path d="M20.5 12a8.5 8.5 0 1 1-2.5-6.02" stroke="${c}" stroke-width="1.9" stroke-linecap="round"/><path d="M20.5 3.8v5.2h-5.2" stroke="${c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`,
  help: (c) => `<circle cx="12" cy="12" r="9" stroke="${c}" stroke-width="1.8"/><path d="M9.5 9.2a2.6 2.6 0 0 1 5 .8c0 1.7-2.5 2.2-2.5 3.7" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1" fill="${c}"/>`,
  settings: (c) => `<circle cx="12" cy="12" r="3" stroke="${c}" stroke-width="1.8"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="${c}" stroke-width="1.6"/>`,
  sun: (c) => `<circle cx="12" cy="12" r="4" stroke="${c}" stroke-width="1.8"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/>`,
  moon: (c) => `<path d="M20.2 14.6A8.2 8.2 0 0 1 9.4 3.8a8.3 8.3 0 1 0 10.8 10.8z" stroke="${c}" stroke-width="1.8" stroke-linejoin="round"/>`,
  shield: (c) => `<path d="M12 3l7.5 3v5.6c0 4.6-3 7.8-7.5 9.4-4.5-1.6-7.5-4.8-7.5-9.4V6L12 3z" stroke="${c}" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 8.2v4.3" stroke="${c}" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="15.5" r="1" fill="${c}"/>`,
  external: (c) => `<path d="M14 4h6v6M20 4l-8.5 8.5M18 13.5v5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6h5" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`,
};

function svgDataUri(svg: string): string {
  return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`;
}

export function ModuleIconBox(props: { moduleId: string; boxPx?: number; iconPx?: number; class?: string }) {
  const boxPx = () => props.boxPx ?? 36;
  const iconPx = () => props.iconPx ?? 20;
  const theme = () => MODULE_THEME[props.moduleId] ?? { c1: '#38bdf8', c2: '#0ea5e9', en: '' };
  const rgb = () => hexToRgb(theme().c1);
  const radius = () => Math.max(8, Math.round(boxPx() * 0.28));
  const body = () => (MOD_BODY as Record<string, string>)[props.moduleId] ?? MOD_BODY.libview;
  const uri = () => svgDataUri(wrapSvg(body(), theme().c1, theme().c2));

  return (
    <span
      class={`inline-flex shrink-0 items-center justify-center ${props.class ?? ''}`}
      style={{
        width: `${boxPx()}px`,
        height: `${boxPx()}px`,
        'border-radius': `${radius()}px`,
        background: `linear-gradient(135deg, rgba(${rgb()}, 0.22) 0%, rgba(${rgb()}, 0.06) 100%)`,
        border: `1px solid rgba(${rgb()}, 0.3)`,
        'box-shadow': `inset 0 1px 0 rgba(255,255,255,0.08), 0 3px 10px -4px rgba(${rgb()}, 0.38)`,
      }}
      aria-hidden="true"
    >
      <span
        style={{
          display: 'inline-block',
          width: `${iconPx()}px`,
          height: `${iconPx()}px`,
          'background-repeat': 'no-repeat',
          'background-position': 'center',
          'background-size': 'contain',
          'background-image': uri(),
        }}
      />
    </span>
  );
}

export function PageIconBox(props: { pageId: string; domain?: string; boxPx?: number; iconPx?: number }) {
  const boxPx = () => props.boxPx ?? 34;
  const iconPx = () => props.iconPx ?? 19;
  const palette = () => {
    const d = props.domain || (props.pageId.startsWith('store') ? 'store' : 'tools');
    if (d === 'store') return { c1: '#38bdf8', c2: '#0284c7', rgb: '56,189,248' };
    if (d === 'community') return { c1: '#4ade80', c2: '#16a34a', rgb: '74,222,128' };
    return { c1: '#a78bfa', c2: '#7c3aed', rgb: '167,139,250' };
  };
  const uri = () => svgDataUri(wrapSvg(PAGE_ICONS[props.pageId] ?? MOD_BODY.libview, palette().c1, palette().c2));

  return (
    <span
      class="inline-flex shrink-0 items-center justify-center"
      style={{
        width: `${boxPx()}px`,
        height: `${boxPx()}px`,
        'border-radius': `${Math.round(boxPx() * 0.28)}px`,
        background: `linear-gradient(135deg, rgba(${palette().rgb}, 0.2), rgba(${palette().rgb}, 0.06))`,
        border: `1px solid rgba(${palette().rgb}, 0.28)`,
      }}
      aria-hidden="true"
    >
      <span
        style={{
          display: 'inline-block',
          width: `${iconPx()}px`,
          height: `${iconPx()}px`,
          'background-repeat': 'no-repeat',
          'background-position': 'center',
          'background-size': 'contain',
          'background-image': uri(),
        }}
      />
    </span>
  );
}

export function UiIcon(props: { name: UiIconName; size?: number; color?: string; class?: string }) {
  const size = () => props.size ?? 16;
  const color = () => props.color ?? 'currentColor';
  const inner = () => (UI_ICON_PATHS[props.name] || UI_ICON_PATHS.info)(color());
  const uri = () => svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">${inner()}</svg>`);

  if (color() === 'currentColor') {
    return (
      <span
        class={`inline-block shrink-0 ${props.class ?? ''}`}
        style={{
          width: `${size()}px`,
          height: `${size()}px`,
          'background-color': 'currentColor',
          '-webkit-mask-image': uri(),
          'mask-image': uri(),
          '-webkit-mask-repeat': 'no-repeat',
          'mask-repeat': 'no-repeat',
          '-webkit-mask-position': 'center',
          'mask-position': 'center',
          '-webkit-mask-size': 'contain',
          'mask-size': 'contain',
        }}
        aria-hidden="true"
      />
    );
  }

  return (
    <span
      class={`inline-block shrink-0 ${props.class ?? ''}`}
      style={{
        width: `${size()}px`,
        height: `${size()}px`,
        'background-repeat': 'no-repeat',
        'background-position': 'center',
        'background-size': 'contain',
        'background-image': uri(),
      }}
      aria-hidden="true"
    />
  );
}
