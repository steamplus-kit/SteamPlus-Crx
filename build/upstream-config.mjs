// 上游接入配置（SteamPlus 3.x）：
//  - 主脚本源 = 组织上游仓库 steam-scriptcat-scripts（按目录领域组织，脚本头带 @match/@run-at/@require/@resource）
//  - 旧仓 SteamKit-Crx/ext 只提供「已 vendored 的依赖库 / 资源包 / GM 垫片 / loopback 兼容脚本」
//  - 组织命名空间仓库 steam-namespace 提供 steamplus-kit 自家共享库与数据
//  - CDN 第三方库（jszip / heic2any 等）落在 upstream/vendor/ 本地缓存，构建默认离线可复现
// 目录全部可用环境变量覆盖，未命中时按 workspace 兄弟目录自动探测。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function resolveDir(envName, candidates) {
  const fromEnv = process.env[envName];
  if (fromEnv) return path.resolve(fromEnv);
  for (const rel of candidates) {
    const abs = path.resolve(ROOT, rel);
    if (fs.existsSync(abs)) return abs;
  }
  return null;
}

export const DIRS = {
  /** 组织上游脚本仓库（主脚本源） */
  upstream: resolveDir('SP_UPSTREAM_DIR', ['../steam-scriptcat-scripts']),
  /** 旧扩展产物树（依赖库 / 资源包 / gm-shim / scripts-meta / loopback） */
  legacyExt: resolveDir('SP_LEGACY_EXT_DIR', ['../SteamKit-Crx/ext']),
  /** 旧用户脚本仓（新上游未收录的 tagfilter / wishlistpage 脚本源） */
  legacyUserscripts: resolveDir('SP_LEGACY_US_DIR', ['../steam-userscripts']),
  /** 组织命名空间仓库（steamplus-kit 自家 libs 与 data） */
  namespace: resolveDir('SP_NAMESPACE_DIR', ['../steam-namespace']),
};

export const VENDOR_DIR = path.join(ROOT, 'upstream', 'vendor');
export const VENDOR_LOCK = path.join(VENDOR_DIR, 'vendor-lock.json');

export function requireDirs(dirs = DIRS) {
  const missing = Object.entries(dirs).filter(([, v]) => !v || !fs.existsSync(v)).map(([k]) => k);
  if (missing.length) {
    throw new Error(
      `上游目录缺失：${missing.join(', ')}\n` +
      `请设置环境变量 SP_UPSTREAM_DIR / SP_LEGACY_EXT_DIR / SP_LEGACY_US_DIR / SP_NAMESPACE_DIR，或把仓库放到 workspace 兄弟目录。`
    );
  }
  return dirs;
}

/** 旧包 id → 新上游主脚本（相对上游仓库根）。out 路径沿用旧链布局，保证功能点门控补丁的 file 键不变。 */
export const LEGACY_PACK_SOURCES = {
  ai: { upstream: 'steam-ai-agent/steam-ai-agent.user.js' },
  activity: { upstream: 'steam-social-nexus/steam-social-nexus.user.js' },
  license: { upstream: 'steam-account-history/Steam-License-Classifier/Steam-License-Classifier.user.js' },
  spending: { upstream: 'steam-account-history/Steam-Spending-History-Classifier/Steam-Spending-History-Classifier.user.js' },
  refund: { upstream: 'steam-refund-radar/steam-refund-radar.user.js' },
  freelib: { upstream: 'steam-free-library-helper/steam-free-library-helper.js' },
  badges: { upstream: 'steam-badge-atlas/steam-badges-card-view.user.js', badgesGridBase: true },
  family: { upstream: 'steam-family-analysis/steam-family-game-analysis.user.js' },
  friend: { upstream: 'steam-friend-manager/steam-friend-manager.user.js' },
  libview: { upstream: 'steam-game-library-viewer/steam-game-library-viewer.user.js' },
  market: { upstream: 'steam-market-enhancer/steam-market-enhancer.user.js' },
  listings: { upstream: 'third-party/steam-market-listings-group/steam-market-listings-group.user.js' },
  calendar: { upstream: 'steam-personal-calendar/Steam-Personal-Calendar.user.js' },
  replay: { upstream: 'steam-replay-dashboard/steam-replay-dashboard.user.js' },
  points: { upstream: 'steam-points-shop-enhancer/steam-points-shop-enhancer.user.js' },
  wishlist: { upstream: 'steam-wishlist-exporter/Steam-Wishlist-Sidebar.user.js' },
  cart: { upstream: 'steam-cart-enhanced/steam-cart-enhanced.user.js' },
  workshop: { upstream: 'steam-workshop-enhancer/steam-workshop-enhancer.user.js' },
  steamdb: { upstream: 'steamdb-freepackages-enhancer/steamdb-freepackages-sorter.user.js' },
  nexusmods: { upstream: 'nexusmods-enhancer/nexusmods-enhancer.user.js' },
  epic: { upstream: 'game-plant-export-script/epic-platform-enhancer/epic-platform-enhancer.user.js' },
  profile: { upstream: 'steam-profile-beautifier/steam-profile-beautifier.user.js' },
  review: { upstream: 'steam-recommend-editor/steam-recommend-editor.js' },
  ea: { upstream: 'game-plant-export-script/ea-platform-enhancer/ea-platform-enhancer.user.js' },
};

/** 新上游独有、但不在旧 scripts-meta 里的自定义链脚本源 */
export const CUSTOM_PACK_SOURCES = {
  registerkey: { upstream: 'third-party/Steam-Registerkey-Enhancer/Steam-Registerkey-Enhancer.js', out: 'vendor/Steam-Registerkey-Enhancer.js' },
  tagfilter: { legacyUserscripts: 'steam-tag-filter/steam-tag-filter.js' },
  wishlistpage: { legacyUserscripts: 'steam-wishlist-exporter/Steam-Wishlist-Enhancer.js', out: 'modules/vendor/Steam-Wishlist-Enhancer.js' },
};

/** 本次纳入的 Steam 域新增脚本（新上游有、旧注册表没有）。world 由 @grant 推导：@grant none → MAIN。 */
export const NEW_PACKS = [
  { pack: 'cloud', module: 'cloud', upstream: 'steam-account-cloud/steam-account-cloud-save.user.js', out: 'modules/vendor/steam-account-cloud-save.js' },
  { pack: 'guide', module: 'guide', upstream: 'steam-guide-editor/steam-guide-editor.user.js', out: 'modules/vendor/steam-guide-editor.js' },
  { pack: 'showcase', module: 'showcase', upstream: 'steam-showcase-uploader/steam-showcase-uploader.user.js', out: 'modules/vendor/steam-showcase-uploader.js' },
  { pack: 'collection', module: 'collection', upstream: 'steam-client-helper/steam-local-clients/steam-collection-manager/steam-collection-manager.user.js', out: 'modules/vendor/steam-collection-manager.js' },
  { pack: 'notes', module: 'notes', upstream: 'steam-client-helper/steam-local-clients/steam-notes-manager/steam-notes-manager.user.js', out: 'modules/vendor/steam-notes-manager.js' },
  { pack: 'inventory', module: 'inventory', upstream: 'third-party/Better_SEE_Inventory/Better_SEE_Inventory.user.js', out: 'modules/vendor/better-see-inventory.js' },
  { pack: 'sonkwo', module: 'sonkwo', upstream: 'game-plant-export-script/sonkwo-platform-enhancer/sonkwo-platform-enhancer.user.js', out: 'modules/vendor/sonkwo-platform-enhancer.js' },
];

/**
 * 独立仓库维护的外部用户脚本（oXnMe，MIT）：不在组织上游仓库内，
 * 构建期由 build/vendor-deps.mjs 从各自仓库拉取到 upstream/vendor/ 并加 sha256 锁。
 * vendorFile 必须与 VENDOR_DEPS 里的 file 同名。
 */
export const EXTERNAL_PACKS = [
  { pack: 'psplus', module: 'psplus', vendorFile: 'ext-steam-psplus.user.js', out: 'modules/vendor/ext-steam-psplus.js', repo: 'https://github.com/steamplus-kit/steam-psplus-overlay' },
  { pack: 'tidy', module: 'tidy', vendorFile: 'ext-steam-tidy.user.js', out: 'modules/vendor/ext-steam-tidy.js', repo: 'https://github.com/steamplus-kit/steam-tidy' },
  { pack: 'keyscan', module: 'keyscan', vendorFile: 'ext-keyscan-dumper.user.js', out: 'modules/vendor/ext-keyscan-dumper.js', repo: 'https://github.com/steamplus-kit/steam-keyscan-dumper' },
];

/** NEW_PACKS + EXTERNAL_PACKS 的统一视图（链规划与来源清单按此遍历） */
export const ALL_NEW_PACKS = [...NEW_PACKS, ...EXTERNAL_PACKS];

/**
 * @require URL → 本地依赖文件映射。
 *  legacy   : 旧 ext 已 vendored 的幂等包装库（data/req-*.js）
 *  namespace: steamplus-kit/steam-namespace 本地仓的共享库（构建期重新做幂等包装）
 *  vendor   : upstream/vendor/ 下的 CDN 第三方库缓存（原始文件）
 */
export const REQUIRE_MAP = [
  { test: /chart\.js@4\.4\.2/, key: 'chart', legacy: 'data/req-chart.js' },
  { test: /html2canvas/i, key: 'html2canvas', legacy: 'data/req-html2canvas.js' },
  { test: /Steam%20Social%20Core\.js|Steam Social Core\.js/i, key: 'social-core', legacy: 'data/req-social-core.js' },
  { test: /Steam%20Social%20Center\.js|Steam Social Center\.js/i, key: 'social-center', legacy: 'data/req-social-center.js' },
  { test: /SGLV%20Core%20Library|SGLV Core Library/i, key: 'sglv-core', legacy: 'data/req-sglv-core.js' },
  { test: /SGLV%20Shared%20CSS|SGLV Shared CSS/i, key: 'sglv-theme', legacy: 'data/req-sglv-theme.js' },
  { test: /SGLV%20PTW%20Framework|SGLV PTW Framework/i, key: 'sglv-ptw-framework', legacy: 'data/req-sglv-ptw-framework.js' },
  { test: /SGLV%20PTW%20Tab%20All|SGLV PTW Tab All/i, key: 'sglv-ptw-tabs', legacy: 'data/req-sglv-ptw-tabs.js' },
  // 拼音字库与 App Detail 库在旧 ext 中并入 SGLV Core 一起 vendored
  { test: /SGLV%20%E6%8B%BC%E9%9F%B3%E5%AD%97%E5%BA%93|SGLV 拼音字库/i, key: 'sglv-core', legacy: 'data/req-sglv-core.js' },
  { test: /SGLV%20App%20Detail|SGLV App Detail/i, key: 'sglv-core', legacy: 'data/req-sglv-core.js' },
  { test: /SGLV%20Plugin%20Host|SGLV Plugin Host/i, key: 'plugin-host', legacy: 'data/req-plugin-host.js' },
  { test: /Steam%20AI-|Steam AI-/i, key: 'saa-game-news', legacy: 'data/req-saa-game-news.js' },
  { test: /saa-search\.lib\.js/i, key: 'saa-search', legacy: 'data/req-saa-search.js' },
  { test: /saa-auth\.lib\.js/i, key: 'saa-auth', namespace: 'libs/saa-auth.lib.js' },
  { test: /sglv-plugin-host\.lib\.js/i, key: 'plugin-host-ns', namespace: 'libs/sglv-plugin-host.lib.js' },
  { test: /jszip@3\.9\.1/i, key: 'jszip', vendor: 'jszip-3.9.1.min.js' },
  { test: /heic2any@0\.0\.4/i, key: 'heic2any', vendor: 'heic2any-0.0.4.min.js' },
];

/** 解析用户脚本头（只读前 64KB，避免把 2MB 脚本整体正则扫描） */
export function parseUserscriptHeader(text) {
  const head = text.slice(0, 65536);
  const all = (k) => [...head.matchAll(new RegExp('^//\\s*@' + k + '\\s+(.+)$', 'gm'))].map((m) => m[1].trim());
  const one = (k) => all(k)[0] || '';
  const runAtRaw = one('run-at').replace(/-/g, '_');
  const grants = all('grant');
  return {
    name: one('name'),
    version: one('version'),
    author: one('author'),
    license: one('license'),
    namespace: one('namespace'),
    homepageURL: one('homepageURL'),
    runAt: runAtRaw || '',
    grants,
    grantNone: grants.length === 1 && grants[0] === 'none',
    matches: all('match').filter((x) => /^(https?|\*):\/\//.test(x)),
    requires: all('require'),
    resources: all('resource').map((line) => {
      const sp = line.indexOf(' ');
      return sp < 0 ? { name: line, url: '' } : { name: line.slice(0, sp), url: line.slice(sp + 1).trim() };
    }),
    background: all('background').length > 0,
  };
}

/** 解析单个 @require URL → { key, kind, srcPath, outRel }；无法解析返回 null */
export function resolveRequire(url, dirs = DIRS) {
  const hit = REQUIRE_MAP.find((r) => r.test.test(url));
  if (!hit) return null;
  if (hit.legacy) {
    return { key: hit.key, kind: 'legacy', srcPath: path.join(dirs.legacyExt, hit.legacy), outRel: hit.legacy };
  }
  if (hit.namespace) {
    const base = path.basename(hit.namespace);
    return { key: hit.key, kind: 'namespace', srcPath: path.join(dirs.namespace, hit.namespace), outRel: `data/req-ns-${base}` };
  }
  if (hit.vendor) {
    return { key: hit.key, kind: 'vendor', srcPath: path.join(VENDOR_DIR, hit.vendor), outRel: `modules/vendor/deps/${hit.vendor}` };
  }
  return null;
}

/** 旧 ext 依赖文件（data/req-*.js）→ REQUIRE_MAP 的逻辑 key，用于「同一逻辑库不重复注入」判定 */
export function legacyKeyOf(outRel) {
  const hit = REQUIRE_MAP.find((r) => r.legacy === outRel);
  return hit ? hit.key : outRel;
}

/** 扫描旧 ext 的 res-*.js，建立 @resource 名 → 文件映射（window.__SF_RES__["name"]） */export function buildResourceMap(dirs = DIRS) {
  const map = new Map();
  const dataDir = path.join(dirs.legacyExt, 'data');
  if (!fs.existsSync(dataDir)) return map;
  for (const f of fs.readdirSync(dataDir)) {
    if (!f.startsWith('res-') || !f.endsWith('.js')) continue;
    const text = fs.readFileSync(path.join(dataDir, f), 'utf8').slice(0, 4096);
    for (const m of text.matchAll(/__SF_RES__\["([^"]+)"\]/g)) {
      if (!map.has(m[1])) map.set(m[1], `data/${f}`);
    }
  }
  return map;
}

export function readUpstreamFile(dirs, rel) {
  const abs = path.join(dirs.upstream, rel);
  if (!fs.existsSync(abs)) throw new Error(`上游脚本不存在：${abs}`);
  const text = fs.readFileSync(abs, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n');
  return { abs, text, header: parseUserscriptHeader(text) };
}

/** 读取 upstream/vendor/ 下的外部仓库脚本（由 build/vendor-deps.mjs 拉取并锁定指纹） */
export function readVendorFile(rel) {
  const abs = path.join(VENDOR_DIR, rel);
  if (!fs.existsSync(abs)) {
    throw new Error(`外部仓库脚本未缓存：${abs}\n请先运行 node build/vendor-deps.mjs（联网拉取并写入 vendor-lock.json）。`);
  }
  const text = fs.readFileSync(abs, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n');
  return { abs, text, header: parseUserscriptHeader(text) };
}
