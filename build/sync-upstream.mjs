// 上游真实业务链同步与元数据生成（SteamPlus 3.x）
// 输入：
//  - 组织上游 steam-scriptcat-scripts（主脚本源，按目录领域组织）
//  - 旧扩展产物树 SteamKit-Crx/ext（只读：已 vendored 的依赖库 / 资源包 / gm-shim / scripts-meta / loopback）
//  - 旧用户脚本仓 steam-userscripts（只读：新上游未收录的 wishlistpage）
//  - 组织命名空间仓 steam-namespace（只读：steamplus-kit 自家 libs）
//  - upstream/vendor（第三方 CDN 依赖本地缓存）
// 输出：
//  - OUT 下业务链文件（依赖库按原相对路径复制，主文件用上游最新源码 + 功能点门控补丁 + 启停守卫重写）
//  - OUT/modules/vendor/ 下新脚本产物与第三方依赖
//  - OUT/modules/bridge/sk-bridge.js（前置 __SK_UPSTREAM__ 元数据）与各链 mark 文件
//  - src/background/chains.js（后台与内容内核共享的纯数据链规划，ESM）
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { HIDE } from './feature-gates.mjs';
import { normalizeLicense } from './lib/registry-check.mjs';
import { FEATURE_EFFECT } from '../packages/core/src/effect-policy.ts';
import { FAB_SPECS } from '../packages/core/src/fab-specs.ts';
import {
  DIRS, requireDirs, LEGACY_PACK_SOURCES, CUSTOM_PACK_SOURCES, ALL_NEW_PACKS,
  resolveRequire, buildResourceMap, readUpstreamFile, readVendorFile, legacyKeyOf, parseUserscriptHeader,
} from './upstream-config.mjs';

import { applyCodePatches } from './feature-gates.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const SIMPLE_MODULES = ['libview', 'family', 'wishlist', 'cart', 'market', 'listings', 'badges', 'profile', 'friend',
  'activity', 'workshop', 'points', 'calendar', 'replay', 'review', 'freelib', 'ai', 'steamdb', 'nexusmods', 'epic', 'ea'];
const ACCOUNT_SPLIT = [
  { pack: 'license', key: 'm-account-license', prefix: 'license.' },
  { pack: 'spending', key: 'm-account-spending', prefix: 'spending.' },
  { pack: 'refund', key: 'm-account-refund', prefix: 'refund.' },
];

const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const isDepFile = (f) => f === 'gm-shim.js' || f.startsWith('data/');

/** 读取旧 ext 的 scripts-meta.js（包元数据 + 共享大资源） */
export function loadLegacyMeta(extDir) {
  const mctx = {};
  vm.runInNewContext(fs.readFileSync(path.join(extDir, 'scripts-meta.js'), 'utf8'), mctx, { filename: 'scripts-meta.js' });
  return { scripts: mctx.__SF_SCRIPTS__ || [], shared: mctx.__SF_SHARED__ || [] };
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

/** MAIN world 极简 GM 存储兜底（仅在 GM_* 不存在时补齐 localStorage 存储，不覆盖已有 GM_*） */
const MAIN_GM_STUB = `/* SteamPlus vendor safety shim (MIT, generated) */
(function () {
  if (typeof window !== 'undefined' && !window.unsafeWindow) window.unsafeWindow = window;
  var NS = '__sk_tf_ls__';
  function readAll() { try { return JSON.parse(localStorage.getItem(NS) || '{}'); } catch (e) { return {}; } }
  function writeAll(o) { try { localStorage.setItem(NS, JSON.stringify(o)); } catch (e) {} }
  if (typeof window !== 'undefined') {
    if (typeof window.GM_getValue !== 'function') window.GM_getValue = function (k, d) { var o = readAll(); return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : d; };
    if (typeof window.GM_setValue !== 'function') window.GM_setValue = function (k, v) { o = readAll(); o[k] = v; writeAll(o); };
    if (typeof window.GM_deleteValue !== 'function') window.GM_deleteValue = function (k) { var o = readAll(); delete o[k]; writeAll(o); };
    if (typeof window.GM_listValues !== 'function') window.GM_listValues = function () { return Object.keys(readAll()); };
    if (typeof window.GM_registerMenuCommand !== 'function') window.GM_registerMenuCommand = function () { return 0; };
  }
})();
`;

/**
 * 解析每个包的「主脚本源 + 依赖清单」。
 * 返回 Map(packId → spec)；spec 字段：
 *   pack, mainOut, srcPath, sourceKind('upstream'|'legacy-userscripts'|'legacy-ext'), header,
 *   deps:[{outRel, srcPath, kind, key}], matches, runAt, world, guard(是否加启停守卫), badgesGridBase,
 *   warnings:[...]
 */
export function buildPackSpecs(dirs, metaScripts, sharedMeta = []) {
  const byPack = new Map(metaScripts.map((s) => [s.id, s]));
  const resMap = buildResourceMap(dirs);
  const sharedFiles = new Set((sharedMeta || []).map((s) => s.file));
  const specs = new Map();

  const resolveDeps = (header, baseDeps, spec) => {
    const deps = baseDeps.map((d) => (typeof d === 'string'
      ? { outRel: d, srcPath: path.join(dirs.legacyExt, d), kind: 'legacy', key: legacyKeyOf(d) }
      : d));
    const haveKeys = new Set(deps.map((d) => d.key));
    for (const url of header.requires) {
      const hit = resolveRequire(url, dirs);
      if (!hit) { spec.warnings.push(`未映射的 @require：${url}`); continue; }
      const familyKey = hit.key.replace(/-ns$/, '');
      if (deps.some((d) => d.outRel === hit.outRel) || haveKeys.has(familyKey)) continue;
      if (!fs.existsSync(hit.srcPath)) throw new Error(`依赖文件不存在：${hit.srcPath}（@require ${url}）`);
      deps.push(hit);
      haveKeys.add(hit.key);
      spec.warnings.push(`按上游 @require 补入依赖：${hit.outRel}`);
    }
    for (const res of header.resources) {
      const rel = resMap.get(res.name);
      if (!rel) { spec.warnings.push(`未映射的 @resource：${res.name} ${res.url}`); continue; }
      if (deps.some((d) => d.outRel === rel)) continue;
      if (sharedFiles.has(rel)) { spec.warnings.push(`@resource ${res.name} 已由共享资源链提供（${rel}），不重复注入`); continue; }
      deps.push({ outRel: rel, srcPath: path.join(dirs.legacyExt, rel), kind: 'legacy', key: rel });
      spec.warnings.push(`按上游 @resource 补入资源：${rel}`);
    }
    return deps;
  };

  // ---- 旧包（scripts-meta 提供依赖顺序与页面匹配，主脚本换成新上游最新源码） ----
  for (const packId of new Set([...SIMPLE_MODULES, ...ACCOUNT_SPLIT.map((a) => a.pack)])) {
    const s = byPack.get(packId);
    if (!s) throw new Error(`上游 scripts-meta 缺少包 ${packId}`);
    const files = (s.js || []).filter((f) => f !== 'state-precheck.js' && f.endsWith('.js'));
    const mainOut = files.filter((f) => !isDepFile(f)).pop();
    if (!mainOut) throw new Error(`包 ${packId} 未找到主脚本文件`);
    const baseDeps = files.filter((f) => f !== mainOut);
    const spec = {
      pack: packId, mainOut, sourceKind: 'legacy-ext', srcPath: path.join(dirs.legacyExt, mainOut),
      header: null, deps: [], matches: (s.matches || []).slice(), excludeMatches: (s.excludeMatches || []).slice(),
      runAt: s.runAt || 'document_idle', world: s.world === 'MAIN' ? 'MAIN' : 'ISOLATED',
      guard: true, badgesGridBase: false, warnings: [],
    };
    const up = LEGACY_PACK_SOURCES[packId];
    if (up) {
      const src = readUpstreamFile(dirs, up.upstream);
      spec.sourceKind = 'upstream';
      spec.srcPath = src.abs;
      spec.header = src.header;
      spec.badgesGridBase = !!up.badgesGridBase;
      if (src.header.matches.length) spec.matches = src.header.matches;
      if (src.header.runAt) spec.runAt = src.header.runAt;
      if (src.header.grantNone) spec.world = 'MAIN';
      spec.deps = resolveDeps(src.header, baseDeps, spec);
    } else {
      spec.deps = baseDeps.map((outRel) => ({ outRel, srcPath: path.join(dirs.legacyExt, outRel), kind: 'legacy', key: outRel }));
      spec.warnings.push(`新上游未收录 ${packId}，沿用旧 ext 产物`);
    }
    specs.set(packId, spec);
  }

  // ---- 自定义链（tagfilter / wishlistpage / registerkey） ----
  for (const [packId, cfg] of Object.entries(CUSTOM_PACK_SOURCES)) {
    const spec = {
      pack: packId, mainOut: cfg.out || '', sourceKind: 'legacy-userscripts', srcPath: '', header: null,
      deps: [], matches: [], excludeMatches: [], runAt: 'document_idle', world: 'ISOLATED',
      guard: true, badgesGridBase: false, warnings: [],
    };
    if (cfg.upstream) {
      const src = readUpstreamFile(dirs, cfg.upstream);
      spec.sourceKind = 'upstream';
      spec.srcPath = src.abs;
      spec.header = src.header;
      if (src.header.matches.length) spec.matches = src.header.matches;
      if (src.header.runAt) spec.runAt = src.header.runAt;
      spec.deps = resolveDeps(src.header, [], spec);
    } else if (cfg.legacyUserscripts) {
      const abs = path.join(dirs.legacyUserscripts, cfg.legacyUserscripts);
      if (!fs.existsSync(abs)) throw new Error(`旧用户脚本不存在：${abs}`);
      spec.srcPath = abs;
      spec.header = parseUserscriptHeader(fs.readFileSync(abs, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n'));
    }
    specs.set(packId, spec);
  }

  // ---- 新增 Steam 域脚本 + 独立仓库外部脚本 ----
  for (const np of ALL_NEW_PACKS) {
    const src = np.vendorFile ? readVendorFile(np.vendorFile) : readUpstreamFile(dirs, np.upstream);
    const spec = {
      pack: np.pack, mainOut: np.out, sourceKind: np.vendorFile ? 'external-repo' : 'upstream', srcPath: src.abs, header: src.header,
      deps: [], matches: src.header.matches.slice(), excludeMatches: [], runAt: src.header.runAt || 'document_idle',
      world: src.header.grantNone ? 'MAIN' : 'ISOLATED', guard: true, badgesGridBase: false, warnings: [],
      repo: np.repo || '',
    };
    const baseDeps = spec.world === 'MAIN' ? [] : [{ outRel: 'gm-shim.js', srcPath: path.join(dirs.legacyExt, 'gm-shim.js'), kind: 'legacy', key: 'gm-shim' }];
    spec.deps = resolveDeps(src.header, baseDeps, spec);
    specs.set(np.pack, spec);
  }

  return specs;
}

/** 纯函数：由包元数据、specs 与注册表构建链规划（不读写文件，便于单测） */
export function buildChainPlan(metaScripts, sharedMeta, registryFeatures, specs = new Map()) {
  const byPack = new Map(metaScripts.map((s) => [s.id, s]));
  const modFeatures = (mod) => registryFeatures.filter((f) => f.module === mod).map((f) => f.id);
  const chains = [];

  const normalizeRunAt = (r) => (r === 'document_end' ? 'document_idle' : (r || 'document_idle'));

  function pushPackChain(key, module, packId, features) {
    const s = byPack.get(packId);
    if (!s) throw new Error(`上游 scripts-meta 缺少包 ${packId}`);
    const spec = specs.get(packId);
    if (!spec) throw new Error(`缺少包 ${packId} 的上游 spec`);
    const world = spec.world;
    const js = [];
    if (world === 'MAIN') js.push('modules/bridge/sk-bridge.js');
    for (const d of spec.deps) js.push(d.outRel);
    js.push(spec.mainOut);
    const mark = `modules/bridge/mark-${key}.js`;
    js.push(mark);
    chains.push({
      key, regId: `sk-dyn-${key.replace(/^m-/, '')}`, module, pack: packId, features,
      matches: spec.matches.slice(), excludeMatches: spec.excludeMatches.slice(),
      runAt: normalizeRunAt(spec.runAt), world, js, mark,
      mainOut: spec.mainOut, spec,
    });
  }

  for (const m of SIMPLE_MODULES) pushPackChain(`m-${m}`, m, m, modFeatures(m));
  for (const a of ACCOUNT_SPLIT) {
    pushPackChain(a.key, 'account', a.pack, registryFeatures.filter((f) => f.id.startsWith(a.prefix)).map((f) => f.id));
  }

  // 3 个自定义链（tagfilter 按 URL 分支拆为两条独立文件链，全关即 0 注入）
  const tagMatches = ['https://store.steampowered.com/wishlist/*', 'https://steamcommunity.com/id/*/games*', 'https://steamcommunity.com/profiles/*/games*', 'https://steamcommunity.com/my/games*'];
  chains.push({
    key: 'm-tagfilter-library', regId: 'sk-dyn-tagfilter-library', module: 'tagfilter', pack: 'tagfilter',
    features: ['tagfilter.library'], matches: tagMatches.filter((m) => m.includes('steamcommunity.com')), excludeMatches: [],
    runAt: 'document_idle', world: 'MAIN',
    js: ['modules/bridge/sk-bridge.js', 'modules/vendor/tag-filter-library.js', 'modules/bridge/mark-m-tagfilter-library.js'],
    mark: 'modules/bridge/mark-m-tagfilter-library.js',
    mainOut: 'modules/vendor/tag-filter-library.js', spec: specs.get('tagfilter'),
  });
  chains.push({
    key: 'm-tagfilter-wishlist', regId: 'sk-dyn-tagfilter-wishlist', module: 'tagfilter', pack: 'tagfilter',
    features: ['tagfilter.wishlist'], matches: tagMatches.filter((m) => m.includes('store.steampowered.com')), excludeMatches: [],
    runAt: 'document_idle', world: 'MAIN',
    js: ['modules/bridge/sk-bridge.js', 'modules/vendor/tag-filter-wishlist.js', 'modules/bridge/mark-m-tagfilter-wishlist.js'],
    mark: 'modules/bridge/mark-m-tagfilter-wishlist.js',
    mainOut: 'modules/vendor/tag-filter-wishlist.js', spec: specs.get('tagfilter'),
  });
  chains.push({
    key: 'm-wishlistpage', regId: 'sk-dyn-wishlistpage', module: 'wishlistpage', pack: 'wishlistpage',
    features: modFeatures('wishlistpage'),
    matches: ['*://store.steampowered.com/wishlist/*', '*://store.steampowered.com/cart*'], excludeMatches: [],
    runAt: 'document_idle', world: 'ISOLATED',
    js: ['gm-shim.js', 'modules/vendor/Steam-Wishlist-Enhancer.js', 'modules/bridge/mark-m-wishlistpage.js'],
    mark: 'modules/bridge/mark-m-wishlistpage.js',
    mainOut: 'modules/vendor/Steam-Wishlist-Enhancer.js', spec: specs.get('wishlistpage'),
  });
  const rk = specs.get('registerkey');
  chains.push({
    key: 'm-registerkey', regId: 'sk-dyn-registerkey', module: 'registerkey', pack: 'registerkey',
    features: modFeatures('registerkey'),
    matches: rk.matches.length ? rk.matches : ['*://store.steampowered.com/account/registerkey*'], excludeMatches: [],
    runAt: normalizeRunAt(rk.runAt), world: 'ISOLATED',
    js: ['gm-shim.js', rk.mainOut, 'modules/bridge/mark-m-registerkey.js'],
    mark: 'modules/bridge/mark-m-registerkey.js',
    mainOut: rk.mainOut, spec: rk,
  });

  // 新增 Steam 域脚本链 + 独立仓库外部脚本链
  for (const np of ALL_NEW_PACKS) {
    const spec = specs.get(np.pack);
    const key = `m-${np.pack}`;
    const js = [];
    if (spec.world === 'MAIN') js.push('modules/bridge/sk-bridge.js');
    for (const d of spec.deps) js.push(d.outRel);
    js.push(spec.mainOut);
    const mark = `modules/bridge/mark-${key}.js`;
    js.push(mark);
    chains.push({
      key, regId: `sk-dyn-${np.pack}`, module: np.module, pack: np.pack, features: modFeatures(np.module),
      matches: spec.matches.slice(), excludeMatches: [], runAt: normalizeRunAt(spec.runAt), world: spec.world,
      js, mark, mainOut: spec.mainOut, spec,
    });
  }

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

  // 上游 __SF_STATE__ 包 id → 功能点列表（覆盖全部链的 pack，含新脚本与外部仓库脚本；
  // 旧实现只遍历 scripts-meta 的包 id，导致新包的启停守卫读不到状态）
  const packFeatures = {};
  for (const c of chains) {
    if (!packFeatures[c.pack]) packFeatures[c.pack] = [];
    for (const fid of c.features) if (!packFeatures[c.pack].includes(fid)) packFeatures[c.pack].push(fid);
  }

  return { chains, sharedChains, featureChain, packFeatures };
}

/** 启停守卫 + GM_info 注入（沿用旧上线包语义；徽章卡片网格支持启动快照级跳过） */
export function wrapPackBody(text, header, { pack, badgesGridBase = false }) {
  const name = (header && header.name) || pack;
  const ver = (header && header.version) || '0.0.0';
  let cond = `typeof window !== 'undefined' && window.__SF_STATE__ && window.__SF_STATE__[${JSON.stringify(pack)}] === false`;
  if (badgesGridBase) {
    // 徽章卡片网格是徽章页卡片视图的载体：启动时关闭该项则保留 Steam 原生徽章列表（刷新后完全恢复原版）；
    // tradeoffer 交易报价页的面板不受卡片网格开关影响
    cond += ` || (location.pathname.indexOf('/badges') !== -1 && typeof window.__SK_BOOT_ON__ === 'function' && !window.__SK_BOOT_ON__('badges.grid'))`;
  }
  const guard = `/* SF-TOGGLE-GUARD */\nif (${cond}) { console.log('[SteamPlus] script disabled by panel:', ${JSON.stringify(pack)}); } else {\ntry { window.GM_info.script.name = ${JSON.stringify(name)}; window.GM_info.script.version = ${JSON.stringify(ver)}; window.GM_info.script.namespace = ${JSON.stringify('sf-crx/' + pack)}; } catch (e) {}\n`;
  return `${guard}${text.trim()}\n}\n`;
}

function wrapReqLib(text, key) {
  return `/* req-lib ${key} — 上游共享库同步 + 幂等包装（多链共注入页面只执行一次） */\nwindow.__SF_REQ__ = window.__SF_REQ__ || {};\nif (!window.__SF_REQ__[${JSON.stringify(key)}]) { window.__SF_REQ__[${JSON.stringify(key)}] = true;\n${text.trim()}\n}\n`;
}

/** 生成主脚本产物文本（补丁 + 守卫），并做语法校验 */
export function renderMain(spec) {
  const raw = fs.readFileSync(spec.srcPath, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n');
  const r = applyCodePatches(raw, spec.mainOut, vm);
  const outText = spec.guard ? wrapPackBody(r.code, spec.header, spec) : r.code;
  new vm.Script(outText, { filename: spec.mainOut });
  return { text: outText, applied: r.applied, raw };
}

/** 上游来源清单条目（供 upstream/sources.json 生成） */
export function collectSourceEntries(dirs, registry, specs) {
  const modById = new Map(registry.modules.map((m) => [m.id, m]));
  const out = [];
  const seen = new Set();
  const add = (moduleId, packId) => {
    const spec = specs.get(packId);
    const mod = modById.get(moduleId);
    if (!spec || !mod) return;
    const key = `${moduleId}:${packId}`;
    if (seen.has(key)) return;
    seen.add(key);
    const raw = fs.readFileSync(spec.srcPath);
    const built = renderMain(spec);
    out.push({
      id: packId,
      module: moduleId,
      name: mod.name,
      authors: mod.authors.slice(),
      upstreamAuthor: (spec.header && spec.header.author) || '',
      // 许可以脚本头部为准（上游按原许可发布，family 为 GPLv3）；头部缺失时回落到注册表模块声明
      license: normalizeLicense((spec.header && spec.header.license) || mod.license),
      version: (spec.header && spec.header.version) || '',
      bundledFile: spec.mainOut,
      bundledBytes: Buffer.byteLength(built.text),
      sha256: sha256(raw),
      upstreamPath: path.relative(ROOT, spec.srcPath).split(path.sep).join('/'),
      upstreamExists: true,
      via: spec.sourceKind,
      ...(spec.repo ? { repo: spec.repo } : {}),
    });
  };
  for (const m of SIMPLE_MODULES) add(m, m);
  for (const a of ACCOUNT_SPLIT) add('account', a.pack);
  add('tagfilter', 'tagfilter');
  add('wishlistpage', 'wishlistpage');
  add('registerkey', 'registerkey');
  for (const np of ALL_NEW_PACKS) add(np.module, np.pack);
  return out;
}

function copyFileEnsured(src, dst) {
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}

function writeTextEnsured(dst, text) {
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.writeFileSync(dst, text, 'utf8');
}

export function syncUpstream(outDir, opts = {}) {
  const dirs = requireDirs({ ...DIRS, ...(opts.dirs || {}) });
  const extDir = dirs.legacyExt;
  const usDir = dirs.legacyUserscripts;
  const registry = JSON.parse(fs.readFileSync(path.join(ROOT, 'features.index.json'), 'utf8'));

  const { scripts: metaScripts, shared: sharedMeta } = loadLegacyMeta(extDir);
  const specs = buildPackSpecs(dirs, metaScripts, sharedMeta);
  const plan = buildChainPlan(metaScripts, sharedMeta, registry.features, specs);

  // 1. 依赖库 / 资源包 / 静态辅助脚本
  const depFiles = new Map(); // outRel → { srcPath, kind, key }
  for (const c of plan.chains) {
    for (const d of (c.spec && c.spec.deps) || []) depFiles.set(d.outRel, d);
  }
  for (const extra of ['gm-prime.js', 'steamloopback.js', 'scripts-meta.js', 'gm-shim.js']) {
    if (fs.existsSync(path.join(extDir, extra)) && !depFiles.has(extra)) {
      depFiles.set(extra, { outRel: extra, srcPath: path.join(extDir, extra), kind: 'legacy', key: extra });
    }
  }
  const patchedSummary = [];
  for (const [outRel, d] of [...depFiles].sort((a, b) => a[0].localeCompare(b[0]))) {
    if (!fs.existsSync(d.srcPath)) throw new Error(`上游文件不存在：${d.srcPath}`);
    if (d.kind === 'namespace') {
      const text = fs.readFileSync(d.srcPath, 'utf8').replace(/\r\n/g, '\n');
      const wrapped = wrapReqLib(text, d.key);
      new vm.Script(wrapped, { filename: outRel });
      writeTextEnsured(path.join(outDir, outRel), wrapped);
      patchedSummary.push(`${outRel}<-namespace (${d.key})`);
    } else {
      copyFileEnsured(d.srcPath, path.join(outDir, outRel));
      if (outRel.endsWith('.js') && !outRel.startsWith('scripts-meta')) {
        try { new vm.Script(fs.readFileSync(d.srcPath, 'utf8'), { filename: outRel }); }
        catch (e) { throw new Error(`上游脚本语法校验失败 ${outRel}: ${e.message}`); }
      }
    }
  }
  for (const sh of plan.sharedChains) {
    const src = path.join(extDir, sh.file);
    if (!fs.existsSync(src)) throw new Error(`共享资源不存在：${src}`);
    copyFileEnsured(src, path.join(outDir, sh.file));
  }

  // 2. 主脚本（新上游源码 + 门控补丁 + 启停守卫）
  const writtenMains = new Set();
  for (const c of plan.chains) {
    const spec = c.spec;
    if (!spec) continue;
    if (c.pack === 'tagfilter') continue; // 下方单独按分支拆分
    if (writtenMains.has(spec.mainOut)) continue;
    writtenMains.add(spec.mainOut);
    if (spec.sourceKind === 'legacy-ext') {
      // 新上游未收录：沿用旧 ext 产物（已含守卫），仅做语法校验
      const text = fs.readFileSync(spec.srcPath, 'utf8');
      new vm.Script(text, { filename: spec.mainOut });
      writeTextEnsured(path.join(outDir, spec.mainOut), text);
      patchedSummary.push(`${spec.mainOut}<-legacy-ext`);
      continue;
    }
    const built = renderMain(spec);
    writeTextEnsured(path.join(outDir, spec.mainOut), built.text);
    patchedSummary.push(`${spec.mainOut}<-${spec.sourceKind} (${built.applied.length})`);
  }

  // 3. tagfilter 拆分为两条独立脚本（library / wishlist）
  const tagSpec = specs.get('tagfilter');
  const tagSrc = fs.readFileSync(tagSpec.srcPath, 'utf8');
  const startLine = 'const startPromise = isWishlistMode ? startWishlist() : startCommunity();';
  if (tagSrc.split(startLine).length - 1 !== 1) throw new Error('tagfilter 启动行未精确命中 1 次');
  const libTag = tagSrc.replace(startLine, 'const startPromise = isWishlistMode ? Promise.resolve() : startCommunity();');
  const wlTag = tagSrc.replace(startLine, 'const startPromise = isWishlistMode ? startWishlist() : Promise.resolve();');
  for (const [name, code] of [['tag-filter-library.js', libTag], ['tag-filter-wishlist.js', wlTag]]) {
    const full = `/* Source: steam-tag-filter by Jerre Jiang (MIT), adapted for per-feature module gating */\n${MAIN_GM_STUB}\n${code}\n`;
    new vm.Script(full, { filename: name });
    writeTextEnsured(path.join(outDir, 'modules/vendor', name), full);
  }

  // 4. 链 mark 标记文件（同时写 DOM data-sk-chains 属性与自定义事件，打通 MAIN/ISOLATED 两个世界的加载感知）
  for (const c of plan.chains) {
    writeTextEnsured(path.join(outDir, c.mark),
      `(function(){try{var k=${JSON.stringify(c.key)};window.__SK_CHAINS__=window.__SK_CHAINS__||{};window.__SK_CHAINS__[k]=true;var el=document.documentElement;if(el){var cur=(el.getAttribute('data-sk-chains')||'').split(',').filter(Boolean);if(cur.indexOf(k)<0){cur.push(k);el.setAttribute('data-sk-chains',cur.join(','));}}document.dispatchEvent(new CustomEvent('__sk_chain_loaded'));}catch(e){}})();\n`);
  }

  // 5. 桥元数据 + 桥文件（桥放在 modules/bridge/sk-bridge.js）
  const hideMap = {};
  for (const f of registry.features) hideMap[f.id] = (HIDE[f.id] || []).slice();
  // 自动补充商店标记真实 class（若静态扫描到）
  try {
    const sgSrc = fs.readFileSync(specs.get('libview').srcPath, 'utf8');
    const extraSg = extractStoreMarkSelectors(sgSrc);
    hideMap['sglv.marks'] = [...new Set([...extraSg, ...(hideMap['sglv.marks'] || [])])];
    const fmSrc = fs.readFileSync(specs.get('family').srcPath, 'utf8');
    const extraFm = extractStoreMarkSelectors(fmSrc);
    hideMap['family.marks'] = [...new Set([...extraFm, ...(hideMap['family.marks'] || [])])];
  } catch (_) { /* 保持静态配置 */ }

  const defaults = {};
  for (const f of registry.features) defaults[f.id] = f.default !== false;
  const moduleFeatures = {};
  for (const m of registry.modules) moduleFeatures[m.id] = registry.features.filter((f) => f.module === m.id).map((f) => f.id);

  const bridgeMeta = { HIDE_MAP: hideMap, PACK_FEATURES: plan.packFeatures, MODULE_FEATURES: moduleFeatures, DEFAULTS: defaults, EFFECT_MODES: FEATURE_EFFECT, FAB_SPECS };
  const bridgeBody = fs.readFileSync(path.join(ROOT, 'apps/extension/src/content/sk-bridge.js'), 'utf8');
  const bridgeOut = `globalThis.__SK_UPSTREAM__ = ${JSON.stringify(bridgeMeta)};\n${bridgeBody}`;
  writeTextEnsured(path.join(outDir, 'modules/bridge/sk-bridge.js'), bridgeOut);

  // 6. Write packages/core/src/chains.ts (pure TypeScript chain metadata shared by background and content boot)
  const chainExport = plan.chains.map((c) => ({
    key: c.key, regId: c.regId, module: c.module, pack: c.pack, features: c.features,
    matches: c.matches, excludeMatches: c.excludeMatches, runAt: c.runAt, world: c.world, js: c.js, mark: c.mark,
  }));
  const compactChainLines = chainExport.map((c) => '  ' + JSON.stringify(c) + ',');
  const compactSharedLines = plan.sharedChains.map((c) => '  ' + JSON.stringify(c) + ',');
  const chainsTsFinal = [
    '// GENERATED by build/sync-upstream.mjs — upstream chain plan and feature mappings (DO NOT EDIT)',
    "import type { ChainSpec, SharedChainSpec } from './types.ts';",
    'export const CHAINS: ChainSpec[] = [', ...compactChainLines, '];',
    'export const SHARED_CHAINS: SharedChainSpec[] = [', ...compactSharedLines, '];',
    'export const FEATURE_CHAIN: Record<string, string[]> = ' + JSON.stringify(plan.featureChain) + ';',
    'export const PACK_FEATURES: Record<string, string[]> = ' + JSON.stringify(plan.packFeatures) + ';',
    '',
  ].join('\n');
  fs.writeFileSync(path.join(ROOT, 'packages/core/src/chains.ts'), chainsTsFinal, 'utf8');

  const totalBizJsBytes = [...depFiles.keys()].reduce((acc, rel) => {
    try { return acc + fs.statSync(path.join(outDir, rel)).size; } catch (_) { return acc; }
  }, 0);

  const warnings = [];
  for (const [packId, spec] of specs) for (const w of spec.warnings) warnings.push(`[${packId}] ${w}`);

  return {
    chains: plan.chains.length, sharedChains: plan.sharedChains.length,
    copiedFiles: depFiles.size, bizMB: +(totalBizJsBytes / 1024 / 1024).toFixed(2),
    patched: patchedSummary, featureCount: registry.features.length,
    warnings,
    chainMatches: [...new Set(plan.chains.flatMap((c) => c.matches || []))],
    packs: [...specs.values()].map((s) => ({
      pack: s.pack, source: s.sourceKind, version: (s.header && s.header.version) || '', mainOut: s.mainOut,
      deps: s.deps.map((d) => d.outRel),
    })),
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const outIdx = process.argv.indexOf('--out');
  const outDir = outIdx > 0 ? process.argv[outIdx + 1] : path.join(ROOT, 'dist/steamplus-crx-debug');
  const info = syncUpstream(outDir);
  console.log('[sync-upstream]', JSON.stringify(info, null, 2));
}
