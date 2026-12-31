// 上游真实业务链同步与元数据生成（v2.20.0）
// 输入：C:\workspace\SteamKit-Crx\ext（只读）+ C:\workspace\steam-userscripts（只读）
// 输出：
//  - OUT 下业务链文件（按原相对路径复制，主文件应用功能点补丁，剔除 state-precheck.js）
//  - OUT/modules/vendor/ 下 3 个新脚本产物（tagfilter 拆为 library / wishlist 两个独立脚本）
//  - OUT/modules/bridge/sk-bridge.js（前置 __SK_UPSTREAM__ 元数据）与各链 mark 文件
//  - src/background/chains.js（后台与内容内核共享的纯数据链规划，ESM）
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { HIDE, CODE_PATCHES, applyCodePatches } from './feature-gates.mjs';
import { FEATURE_EFFECT } from '../src/core/effect-policy.js';
import { FAB_SPECS } from '../src/core/fab-specs.js';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DEFAULT_EXT_DIR = process.env.SK_UPSTREAM_EXT || 'C:/workspace/SteamKit-Crx/ext';
export const DEFAULT_US_DIR = process.env.SK_USER_SCRIPTS || 'C:/workspace/steam-userscripts';

const SIMPLE_MODULES = ['libview', 'family', 'wishlist', 'cart', 'market', 'listings', 'badges', 'profile', 'friend',
  'activity', 'workshop', 'points', 'calendar', 'replay', 'review', 'freelib', 'ai', 'steamdb', 'nexusmods', 'epic', 'ea'];
const ACCOUNT_SPLIT = [
  { pack: 'license', key: 'm-account-license', prefix: 'license.' },
  { pack: 'spending', key: 'm-account-spending', prefix: 'spending.' },
  { pack: 'refund', key: 'm-account-refund', prefix: 'refund.' },
];

/** 解析用户脚本文件头 @match */
function parseAtMatches(code, fallback = []) {
  const out = [];
  for (const line of code.split('\n').slice(0, 80)) {
    const m = line.match(/^\s*\/\/\s*@match\s+(\S+)/);
    if (m && !out.includes(m[1])) out.push(m[1]);
  }
  return out.length ? out : fallback.slice();
}

function copyFileEnsured(src, dst) {
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}

function writeTextEnsured(dst, text) {
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.writeFileSync(dst, text, 'utf8');
}

/** 从源码商店卡片注入上下文里提取自定义徽章 class（补全 sglv.marks / family.marks 的真实选择器） */
function extractStoreMarkSelectors(code) {
  const out = new Set();
  const lines = code.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (/game_area_already_owned|search_result_row|tab_item|small_cap|ds_flag|keylol/i.test(lines[i]) && /class|createElement|innerHTML|insertAdjacent/.test(lines[i])) {
      const slice = lines.slice(i, i + 10).join('\n');
      for (const m of slice.matchAll(/class(?:Name)?\s*=\s*['"`]([a-zA-Z][\w -]{2,50})['"`]/g)) {
        for (const cls of m[1].split(/\s+/)) {
          if (/^(sg|fa)[a-z0-9-]{2,}$/i.test(cls) && /mark|badge|own|tag|lib|fam|share/i.test(cls) && !/^(fa-tab|sglv-overlay|sglv-panel)/.test(cls)) out.add('.' + cls);
        }
      }
    }
  }
  return [...out].slice(0, 12);
}

/** 纯函数：由上游包元数据与注册表构建链规划（不读写文件，便于单测） */
export function buildChainPlan(metaScripts, sharedMeta, registryFeatures) {
  const byPack = new Map(metaScripts.map((s) => [s.id, s]));
  const modFeatures = (mod) => registryFeatures.filter((f) => f.module === mod).map((f) => f.id);
  const chains = [];

  function pushPackChain(key, module, packId, features, extraFilterJs) {
    const s = byPack.get(packId);
    if (!s) throw new Error(`上游 scripts-meta 缺少包 ${packId}`);
    const world = s.world === 'MAIN' ? 'MAIN' : 'ISOLATED';
    let files = (s.js || []).filter((f) => f !== 'state-precheck.js' && f.endsWith('.js'));
    if (typeof extraFilterJs === 'function') files = extraFilterJs(files);
    const mark = `modules/bridge/mark-${key}.js`;
    const js = [...files];
    if (world === 'MAIN') js.unshift('modules/bridge/sk-bridge.js');
    js.push(mark);
    const runAt = s.runAt === 'document_end' ? 'document_idle' : (s.runAt || 'document_idle');
    chains.push({
      key, regId: `sk-dyn-${key.replace(/^m-/, '')}`, module, pack: packId, features,
      matches: (s.matches || []).slice(), excludeMatches: (s.excludeMatches || []).slice(),
      runAt, world, js, mark,
    });
  }

  for (const m of SIMPLE_MODULES) pushPackChain(`m-${m}`, m, m, modFeatures(m));
  for (const a of ACCOUNT_SPLIT) {
    pushPackChain(a.key, 'account', a.pack, registryFeatures.filter((f) => f.id.startsWith(a.prefix)).map((f) => f.id));
  }

  // 3 个新脚本（各自独立链；tagfilter 按 URL 分支拆为两条独立文件链，全关即 0 注入）
  const tagMatches = ['https://store.steampowered.com/wishlist/*', 'https://steamcommunity.com/id/*/games*', 'https://steamcommunity.com/profiles/*/games*', 'https://steamcommunity.com/my/games*'];
  chains.push({
    key: 'm-tagfilter-library', regId: 'sk-dyn-tagfilter-library', module: 'tagfilter', pack: 'tagfilter',
    features: ['tagfilter.library'], matches: tagMatches.filter((m) => m.includes('steamcommunity.com')), excludeMatches: [],
    runAt: 'document_idle', world: 'MAIN',
    js: ['modules/bridge/sk-bridge.js', 'modules/vendor/tag-filter-library.js', 'modules/bridge/mark-m-tagfilter-library.js'],
    mark: 'modules/bridge/mark-m-tagfilter-library.js',
  });
  chains.push({
    key: 'm-tagfilter-wishlist', regId: 'sk-dyn-tagfilter-wishlist', module: 'tagfilter', pack: 'tagfilter',
    features: ['tagfilter.wishlist'], matches: tagMatches.filter((m) => m.includes('store.steampowered.com')), excludeMatches: [],
    runAt: 'document_idle', world: 'MAIN',
    js: ['modules/bridge/sk-bridge.js', 'modules/vendor/tag-filter-wishlist.js', 'modules/bridge/mark-m-tagfilter-wishlist.js'],
    mark: 'modules/bridge/mark-m-tagfilter-wishlist.js',
  });
  chains.push({
    key: 'm-wishlistpage', regId: 'sk-dyn-wishlistpage', module: 'wishlistpage', pack: 'wishlistpage',
    features: modFeatures('wishlistpage'),
    matches: ['*://store.steampowered.com/wishlist/*', '*://store.steampowered.com/cart*'], excludeMatches: [],
    runAt: 'document_idle', world: 'ISOLATED',
    js: ['gm-shim.js', 'modules/vendor/Steam-Wishlist-Enhancer.js', 'modules/bridge/mark-m-wishlistpage.js'],
    mark: 'modules/bridge/mark-m-wishlistpage.js',
  });
  chains.push({
    key: 'm-registerkey', regId: 'sk-dyn-registerkey', module: 'registerkey', pack: 'registerkey',
    features: modFeatures('registerkey'),
    matches: ['*://store.steampowered.com/account/registerkey*'], excludeMatches: [],
    runAt: 'document_idle', world: 'ISOLATED',
    js: ['gm-shim.js', 'modules/vendor/Steam-Registerkey-Enhancer.js', 'modules/bridge/mark-m-registerkey.js'],
    mark: 'modules/bridge/mark-m-registerkey.js',
  });

  // 旧包 id → 链 key 列表（共享大资源按开启链并集注册）
  const packChains = new Map();
  for (const c of chains) {
    if (c.pack === 'tagfilter' || c.pack === 'wishlistpage' || c.pack === 'registerkey') continue;
    if (!packChains.has(c.pack)) packChains.set(c.pack, []);
    packChains.get(c.pack).push(c.key);
  }
  const sharedChains = (sharedMeta || []).map((sh) => {
    const keys = (sh.scripts || []).flatMap((pid) => packChains.get(pid) || []);
    const fids = [...new Set(keys.flatMap((k) => chains.find((c) => c.key === k).features))];
    return {
      key: `sh-${sh.id}`, regId: `sk-dyn-sh-${sh.id}`, file: sh.file, files: [sh.file],
      chains: keys, features: fids,
      runAt: 'document_start', world: 'ISOLATED',
    };
  });

  // FEATURE_CHAIN：fid → 业务链 key 列表
  const featureChain = {};
  for (const f of registryFeatures) {
    featureChain[f.id] = chains.filter((c) => c.features.includes(f.id)).map((c) => c.key);
  }

  // 上游 __SF_STATE__ 包 id → 功能点列表
  const packFeatures = {};
  for (const s of metaScripts) {
    packFeatures[s.id] = chains.filter((c) => c.pack === s.id).flatMap((c) => c.features);
  }

  return { chains, sharedChains, featureChain, packFeatures };
}

/** MAIN world 极简 GM 存储兜底（仅在 GM_* 不存在时补齐 localStorage 存储，不覆盖已有 GM_*） */
const MAIN_GM_STUB = `/* SteamKit vendor safety shim (MIT, generated) */
(function () {
  if (typeof window !== 'undefined' && !window.unsafeWindow) window.unsafeWindow = window;
  var NS = '__sk_tf_ls__';
  function readAll() { try { return JSON.parse(localStorage.getItem(NS) || '{}'); } catch (e) { return {}; } }
  function writeAll(o) { try { localStorage.setItem(NS, JSON.stringify(o)); } catch (e) {} }
  if (typeof window !== 'undefined') {
    if (typeof window.GM_getValue !== 'function') window.GM_getValue = function (k, d) { var o = readAll(); return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : d; };
    if (typeof window.GM_setValue !== 'function') window.GM_setValue = function (k, v) { var o = readAll(); o[k] = v; writeAll(o); };
    if (typeof window.GM_deleteValue !== 'function') window.GM_deleteValue = function (k) { var o = readAll(); delete o[k]; writeAll(o); };
    if (typeof window.GM_listValues !== 'function') window.GM_listValues = function () { return Object.keys(readAll()); };
    if (typeof window.GM_registerMenuCommand !== 'function') window.GM_registerMenuCommand = function () { return 0; };
  }
})();
`;

export function syncUpstream(outDir, opts = {}) {
  const extDir = opts.extDir || DEFAULT_EXT_DIR;
  const usDir = opts.usDir || DEFAULT_US_DIR;
  const registry = JSON.parse(fs.readFileSync(path.join(ROOT, 'features.index.json'), 'utf8'));

  const mctx = {};
  vm.runInNewContext(fs.readFileSync(path.join(extDir, 'scripts-meta.js'), 'utf8'), mctx, { filename: 'scripts-meta.js' });
  const metaScripts = mctx.__SF_SCRIPTS__ || [];
  const sharedMeta = mctx.__SF_SHARED__ || [];
  const plan = buildChainPlan(metaScripts, sharedMeta, registry.features);

  // 上游新版直读覆盖：好友动态社交中心 v4.44+ 与徽章增强 v1.35+ 直接取上游最新 .user.js（不再用旧仓陈旧副本），
  // 社交中心依赖库同步升级到与新版主脚本匹配的 Steam Social Center 3.13+。
  // 链内文件相对路径保持不变（后台注册、补注入与来源清单无需改路径），只替换内容与同步上游 @match / @run-at。
  const overrides = {
    'activity/steam-activity-modern.js': { kind: 'pack', pack: 'activity', src: path.join(usDir, 'steam-activity/steam-activity-modern.user.js'), syncHeader: true },
    'badges/steam-badges-card-view.js': { kind: 'pack', pack: 'badges', badgesGridBase: true, src: path.join(usDir, 'steam-badges-card-view/steam-badges-card-view.user.js'), syncHeader: true },
    'data/req-social-center.js': { kind: 'req-lib', reqKey: 'social-center', src: path.join(usDir, 'steam-activity/libs/steam-social-center.lib.js') },
  };

  function parseUserHeaders(text) {
    const head = text.slice(0, 12000);
    const grab = (k) => { const m = head.match(new RegExp('^//\\s*@' + k + '\\s+([^\\r\\n]+)', 'm')); return m ? m[1].trim() : ''; };
    const matches = [...head.matchAll(/^\/\/\s*@match\s+([^\r\n]+)/gm)].map((m) => m[1].trim()).filter((x) => /^https?:\/\//.test(x));
    return { name: grab('name'), version: grab('version'), runAt: grab('run-at').replace(/-/g, '_'), matches };
  }

  for (const c of plan.chains) {
    const hitRel = Object.keys(overrides).find((rel) => overrides[rel].syncHeader && c.js.includes(rel));
    if (!hitRel) continue;
    const h = parseUserHeaders(fs.readFileSync(overrides[hitRel].src, 'utf8'));
    if (h.matches.length) c.matches = h.matches;
    if (h.runAt) c.runAt = h.runAt;
  }

  function wrapPackBody(text, h, ov) {
    const name = h.name || ov.pack;
    const ver = h.version || '0.0.0';
    let cond = `typeof window !== 'undefined' && window.__SF_STATE__ && window.__SF_STATE__[${JSON.stringify(ov.pack)}] === false`;
    if (ov.badgesGridBase) {
      // 徽章卡片网格是徽章页卡片视图的载体：启动时关闭该项则保留 Steam 原生徽章列表（刷新后完全恢复原版）；
      // tradeoffer 交易报价页的面板不受卡片网格开关影响
      cond += ` || (location.pathname.indexOf('/badges') !== -1 && typeof window.__SK_BOOT_ON__ === 'function' && !window.__SK_BOOT_ON__('badges.grid'))`;
    }
    const guard = `/* SF-TOGGLE-GUARD */\nif (${cond}) { console.log('[SteamKit] script disabled by panel:', ${JSON.stringify(ov.pack)}); } else {\ntry { window.GM_info.script.name = ${JSON.stringify(name)}; window.GM_info.script.version = ${JSON.stringify(ver)}; window.GM_info.script.namespace = ${JSON.stringify('sf-crx/' + ov.pack)}; } catch (e) {}\n`;
    return `${guard}${text.trim()}\n}\n`;
  }

  function wrapReqLib(text, ov) {
    const key = ov.reqKey;
    return `/* req-lib ${key} — 上游最新源码同步 + 幂等包装（多链共注入页面只执行一次） */\nwindow.__SF_REQ__ = window.__SF_REQ__ || {};\nif (!window.__SF_REQ__[${JSON.stringify(key)}]) { window.__SF_REQ__[${JSON.stringify(key)}] = true;\n${text.trim()}\n}\n`;
  }

  // 1. 复制业务链文件（原相对路径）并给主文件应用补丁
  const filesToCopy = new Set();
  for (const c of plan.chains) for (const f of c.js) if (!f.startsWith('modules/')) filesToCopy.add(f);
  for (const sh of plan.sharedChains) filesToCopy.add(sh.file);
  // 静态辅助脚本与 loopback 兼容脚本
  for (const extra of ['gm-prime.js', 'steamloopback.js', 'scripts-meta.js']) {
    if (fs.existsSync(path.join(extDir, extra))) filesToCopy.add(extra);
  }

  const patchedSummary = [];
  for (const rel of [...filesToCopy].sort()) {
    const src = path.join(extDir, rel);
    const ov = overrides[rel];
    if (ov) {
      if (!fs.existsSync(ov.src)) throw new Error(`上游覆盖源文件不存在：${ov.src}`);
      const raw = fs.readFileSync(ov.src, 'utf8').replace(/\r\n/g, '\n');
      const r = applyCodePatches(raw, rel, vm);
      let outText = r.code;
      if (ov.kind === 'pack') outText = wrapPackBody(r.code, parseUserHeaders(raw), ov);
      else if (ov.kind === 'req-lib') outText = wrapReqLib(r.code, ov);
      new vm.Script(outText, { filename: rel });
      writeTextEnsured(path.join(outDir, rel), outText);
      patchedSummary.push(`${rel}<-upstream-override (${r.applied.length})`);
      continue;
    }
    if (!fs.existsSync(src)) throw new Error(`上游文件不存在：${rel}`);
    const dst = path.join(outDir, rel);
    if (CODE_PATCHES.some((g) => g.file === rel)) {
      const text = fs.readFileSync(src, 'utf8');
      const r = applyCodePatches(text, rel, vm);
      writeTextEnsured(dst, r.code);
      patchedSummary.push(`${rel} (${r.applied.length})`);
    } else {
      copyFileEnsured(src, dst);
      // 兜底语法校验：确保拷进包内的 js 都能被解析
      if (rel.endsWith('.js') && !rel.startsWith('scripts-meta')) {
        try { new vm.Script(fs.readFileSync(src, 'utf8'), { filename: rel }); }
        catch (e) { throw new Error(`上游脚本语法校验失败 ${rel}: ${e.message}`); }
      }
    }
  }

  // 2. 生成 3 个新脚本 vendor 产物
  const tagSrcPath = path.join(usDir, 'steam-tag-filter/steam-tag-filter.js');
  const tagSrc = fs.readFileSync(tagSrcPath, 'utf8');
  const startLine = 'const startPromise = isWishlistMode ? startWishlist() : startCommunity();';
  if (tagSrc.split(startLine).length - 1 !== 1) throw new Error('tagfilter 启动行未精确命中 1 次');
  const libTag = tagSrc.replace(startLine, 'const startPromise = isWishlistMode ? Promise.resolve() : startCommunity();');
  const wlTag = tagSrc.replace(startLine, 'const startPromise = isWishlistMode ? startWishlist() : Promise.resolve();');
  for (const [name, code] of [['tag-filter-library.js', libTag], ['tag-filter-wishlist.js', wlTag]]) {
    const full = `/* Source: steam-tag-filter by Jerre Jiang (MIT), adapted for per-feature module gating */\n${MAIN_GM_STUB}\n${code}\n`;
    new vm.Script(full, { filename: name });
    writeTextEnsured(path.join(outDir, 'modules/vendor', name), full);
  }

  const wlePath = path.join(usDir, 'steam-wishlist-exporter/Steam-Wishlist-Enhancer.js');
  writeTextEnsured(path.join(outDir, 'modules/vendor/Steam-Wishlist-Enhancer.js'),
    '/* Source: Steam-Wishlist-Enhancer by beerlee (MIT) */\n' + fs.readFileSync(wlePath, 'utf8'));

  const rkRel = 'vendor/Steam-Registerkey-Enhancer.js';
  const rkSrc = fs.readFileSync(path.join(usDir, 'Steam-Registerkey-Enhancer/Steam-Registerkey-Enhancer.js'), 'utf8');
  const rkPatched = applyCodePatches(rkSrc, rkRel, vm);
  new vm.Script(rkPatched.code, { filename: rkRel });
  writeTextEnsured(path.join(outDir, 'modules/vendor/Steam-Registerkey-Enhancer.js'), rkPatched.code);
  patchedSummary.push(`${rkRel} (${rkPatched.applied.length})`);

  // 3. 链 mark 标记文件（同时写 DOM data-sk-chains 属性与自定义事件，打通 MAIN/ISOLATED 两个世界的加载感知）
  for (const c of plan.chains) {
    writeTextEnsured(path.join(outDir, c.mark),
      `(function(){try{var k=${JSON.stringify(c.key)};window.__SK_CHAINS__=window.__SK_CHAINS__||{};window.__SK_CHAINS__[k]=true;var el=document.documentElement;if(el){var cur=(el.getAttribute('data-sk-chains')||'').split(',').filter(Boolean);if(cur.indexOf(k)<0){cur.push(k);el.setAttribute('data-sk-chains',cur.join(','));}}document.dispatchEvent(new CustomEvent('__sk_chain_loaded'));}catch(e){}})();\n`);
  }

  // 4. 桥元数据 + 桥文件（桥放在 modules/bridge/sk-bridge.js）
  const hideMap = {};
  for (const f of registry.features) hideMap[f.id] = (HIDE[f.id] || []).slice();
  // 自动补充商店标记真实 class（若静态扫描到）
  try {
    const sgSrc = fs.readFileSync(path.join(extDir, 'library/steam-game-library-viewer.js'), 'utf8');
    const extraSg = extractStoreMarkSelectors(sgSrc);
    hideMap['sglv.marks'] = [...new Set([...extraSg, ...(hideMap['sglv.marks'] || [])])];
    const fmSrc = fs.readFileSync(path.join(extDir, 'family/steam-family-game-analysis.js'), 'utf8');
    const extraFm = extractStoreMarkSelectors(fmSrc);
    hideMap['family.marks'] = [...new Set([...extraFm, ...(hideMap['family.marks'] || [])])];
  } catch (_) { /* 保持静态配置 */ }

  const defaults = {};
  for (const f of registry.features) defaults[f.id] = f.default !== false;
  const moduleFeatures = {};
  for (const m of registry.modules) moduleFeatures[m.id] = registry.features.filter((f) => f.module === m.id).map((f) => f.id);

  const bridgeMeta = { HIDE_MAP: hideMap, PACK_FEATURES: plan.packFeatures, MODULE_FEATURES: moduleFeatures, DEFAULTS: defaults, EFFECT_MODES: FEATURE_EFFECT, FAB_SPECS };
  const bridgeBody = fs.readFileSync(path.join(ROOT, 'src/content/sk-bridge.js'), 'utf8');
  const bridgeOut = `globalThis.__SK_UPSTREAM__ = ${JSON.stringify(bridgeMeta)};\n${bridgeBody}`;
  writeTextEnsured(path.join(outDir, 'modules/bridge/sk-bridge.js'), bridgeOut);

  // 5. 写入 src/background/chains.js（纯数据 ESM，供后台与 boot.js 使用）
  const chainExport = plan.chains.map((c) => ({
    key: c.key, regId: c.regId, module: c.module, pack: c.pack, features: c.features,
    matches: c.matches, excludeMatches: c.excludeMatches, runAt: c.runAt, world: c.world, js: c.js, mark: c.mark,
  }));
  const compactChainLines = chainExport.map((c) => '  ' + JSON.stringify(c) + ',');
  const compactSharedLines = plan.sharedChains.map((c) => '  ' + JSON.stringify(c) + ',');
  const chainsJsFinal = [
    '// GENERATED by build/sync-upstream.mjs — 上游业务链与功能点映射（DO NOT EDIT；改映射请改 build/sync-upstream.mjs / feature-gates.mjs）',
    'export const CHAINS = [', ...compactChainLines, '];',
    'export const SHARED_CHAINS = [', ...compactSharedLines, '];',
    'export const FEATURE_CHAIN = ' + JSON.stringify(plan.featureChain) + ';',
    'export const PACK_FEATURES = ' + JSON.stringify(plan.packFeatures) + ';',
    '',
  ].join('\n');
  fs.writeFileSync(path.join(ROOT, 'src/background/chains.js'), chainsJsFinal, 'utf8');

  const totalBizJsBytes = [...filesToCopy].reduce((acc, rel) => {
    try { return acc + fs.statSync(path.join(outDir, rel)).size; } catch (_) { return acc; }
  }, 0);

  return {
    chains: plan.chains.length, sharedChains: plan.sharedChains.length,
    copiedFiles: filesToCopy.size, bizMB: +(totalBizJsBytes / 1024 / 1024).toFixed(2),
    patched: patchedSummary, featureCount: registry.features.length,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const outIdx = process.argv.indexOf('--out');
  const outDir = outIdx > 0 ? process.argv[outIdx + 1] : path.join(ROOT, 'dist/steamkit-crx-2.20.0-debug');
  const info = syncUpstream(outDir);
  console.log('[sync-upstream]', JSON.stringify(info, null, 2));
}
