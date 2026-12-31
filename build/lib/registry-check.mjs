// 注册表校验（build 与 verify 共用，纯函数，可单测）
import fs from 'node:fs';
import path from 'node:path';

export const SPLITS = ['A', 'B', 'L'];
export const LOADS = ['eager', 'idle', 'lazy'];
export const RISKS = ['normal', 'account-write', 'market-write'];
export const DOMAINS = ['store', 'community', 'tools'];
export const RUNATS = ['document_start', 'document_end', 'document_idle'];
/** 允许的许可：本仓自有代码 MIT；上游按原许可收录（family 脚本上游为 GPLv3） */
export const LICENSES = ['MIT', 'GPL-3.0'];

/** 脚本头部许可 → 注册表许可标识（上游写法不一，统一归一） */
export function normalizeLicense(raw) {
  const s = String(raw || '').trim();
  const low = s.toLowerCase();
  if (!low) return 'MIT';
  if (low.includes('gpl')) return 'GPL-3.0';
  if (low.includes('mit')) return 'MIT';
  if (low.includes('apache')) return 'Apache-2.0';
  return s;
}

export function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

/** 读取注册表并返回结构校验结果 */
export function validate(reg) {
  const errors = [];
  const warnings = [];
  const E = (m) => errors.push(m);

  if (!reg || typeof reg !== 'object') return { errors: ['registry: not an object'], warnings, stats: {} };
  if (reg.schema !== 2) E(`schema: expect 2, got ${reg.schema}`);
  if (!reg.version) E('version: missing');

  const pages = reg.pageRules || [];
  const modules = reg.modules || [];
  const features = reg.features || [];

  // ---- pages ----
  const pageIds = new Set();
  for (const p of pages) {
    if (!p.id) { E('page: missing id'); continue; }
    if (pageIds.has(p.id)) E(`page ${p.id}: duplicate id`);
    pageIds.add(p.id);
    if (!DOMAINS.includes(p.domain)) E(`page ${p.id}: bad domain ${p.domain}`);
    if (!Array.isArray(p.match) || !p.match.length) E(`page ${p.id}: match missing`);
    else for (const m of p.match) { try { new RegExp(m); } catch (e) { E(`page ${p.id}: bad regex ${m}`); } }
    if (!Array.isArray(p.patterns) || !p.patterns.length) E(`page ${p.id}: patterns missing`);
  }
  // 至少一个 fallback 页面
  if (!pages.some((p) => p.fallback)) E('page: no fallback rule (store.home expected)');

  // ---- modules ----
  const modIds = new Set();
  const modById = new Map();
  for (const m of modules) {
    if (!m.id) { E('module: missing id'); continue; }
    if (modIds.has(m.id)) E(`module ${m.id}: duplicate id`);
    modIds.add(m.id);
    modById.set(m.id, m);
    if (!m.name) E(`module ${m.id}: missing name`);
    if (!RUNATS.includes(m.runAt)) E(`module ${m.id}: bad runAt ${m.runAt}`);
    if (!m.source) E(`module ${m.id}: missing source`);
    if (!Array.isArray(m.authors) || !m.authors.length) E(`module ${m.id}: authors empty`);
    if (!LICENSES.includes(m.license)) E(`module ${m.id}: license must be one of ${LICENSES.join('/')}, got ${m.license}`);
  }

  // ---- features ----
  const featIds = new Set();
  const byModule = {};
  for (const f of features) {
    if (!f.id) { E('feature: missing id'); continue; }
    if (featIds.has(f.id)) E(`feature ${f.id}: duplicate id`);
    featIds.add(f.id);
    // id 前缀规则：默认 <module>.；以下模块沿用历史前缀
    // account → license./spending./refund.；wishlistpage → wle.；libview → sglv.；nexusmods → nexus.
    const PREFIX = {
      account: /^(license|spending|refund)\./,
      wishlistpage: /^wle\./,
      libview: /^sglv\./,
      nexusmods: /^nexus\./,
    };
    const rx = PREFIX[f.module] || new RegExp('^' + f.module.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\.');
    if (!rx.test(f.id)) E(`feature ${f.id}: id prefix does not match module ${f.module}`);
    if (!modIds.has(f.module)) E(`feature ${f.id}: unknown module ${f.module}`);
    if (!f.name) E(`feature ${f.id}: missing name`);
    if (!Array.isArray(f.pages) || !f.pages.length) E(`feature ${f.id}: pages empty`);
    else for (const pg of f.pages) if (!pageIds.has(pg)) E(`feature ${f.id}: unknown page ${pg}`);
    if (typeof f.default !== 'boolean') E(`feature ${f.id}: default must be boolean`);
    if (![1, 2, 3].includes(f.phase)) E(`feature ${f.id}: bad phase ${f.phase}`);
    if (!SPLITS.includes(f.split)) E(`feature ${f.id}: bad split ${f.split}`);
    if (!LOADS.includes(f.load)) E(`feature ${f.id}: bad load ${f.load}`);
    if (!RISKS.includes(f.risk || 'normal')) E(`feature ${f.id}: bad risk ${f.risk}`);
    if (!Array.isArray(f.effects) || !f.effects.length) E(`feature ${f.id}: effects empty`);
    if (!Array.isArray(f.authors) || !f.authors.length) E(`feature ${f.id}: authors empty`);
    if (!LICENSES.includes(f.license)) E(`feature ${f.id}: license must be one of ${LICENSES.join('/')}, got ${f.license}`);
    else {
      const owner = modById.get(f.module);
      if (owner && owner.license !== f.license) E(`feature ${f.id}: license ${f.license} differs from module ${f.module} license ${owner.license}`);
    }
    if (!Array.isArray(f.domains) || !f.domains.length) E(`feature ${f.id}: domains empty`);
    (byModule[f.module] = byModule[f.module] || []).push(f.id);
  }
  // 模块必须有功能点
  for (const m of modules) if (!byModule[m.id] || !byModule[m.id].length) E(`module ${m.id}: has no features`);
  // 页面必须至少被一个功能点引用（fallback 页面可能为空，给警告）
  for (const p of pages) {
    if (!features.some((f) => f.pages.includes(p.id))) {
      (p.fallback ? warnings : errors).push(`page ${p.id}: no feature references it`);
    }
  }
  // 域必须有功能点
  for (const d of DOMAINS) {
    if (!features.some((f) => (f.domains || []).includes(d))) warnings.push(`domain ${d}: no feature references it`);
  }

  const stats = {
    version: reg.version,
    features: features.length,
    modules: modules.length,
    pages: pages.length,
    bySplit: count(features, (f) => f.split),
    byLoad: count(features, (f) => f.load),
    byPhase: count(features, (f) => String(f.phase)),
    byDomain: count(features.flatMap((f) => f.domains || []), (d) => d),
    byAuthor: count(features.flatMap((f) => f.authors || []), (a) => a),
    byLicense: count(features, (f) => f.license),
  };
  return { errors, warnings, stats };
}

function count(arr, keyFn) {
  const o = {};
  for (const x of arr) { const k = keyFn(x); o[k] = (o[k] || 0) + 1; }
  return o;
}

/** 同步上游来源与注册表（模块作者/许可/版本一致性） */
export function validateSources(reg, sources) {
  const errors = [];
  const warnings = [];
  const list = (sources && sources.sources) || [];
  const mods = new Map(reg.modules.map((m) => [m.id, m]));
  for (const m of reg.modules) {
    if (!list.some((s) => s.module === m.id)) errors.push(`sources: module ${m.id} has no source entry`);
  }
  for (const s of list) {
    const m = mods.get(s.module);
    if (!m) { errors.push(`sources: ${s.id} references unknown module ${s.module}`); continue; }
    if (!LICENSES.includes(s.license)) errors.push(`sources: ${s.id} license must be one of ${LICENSES.join('/')}, got ${s.license}`);
    else if (s.license !== m.license) errors.push(`sources: ${s.id} license ${s.license} differs from module ${s.module} license ${m.license}`);
    if (s.via !== 'merged' && !s.sha256) errors.push(`sources: ${s.id} missing sha256`);
    if (s.via !== 'merged' && s.upstreamExists === false) warnings.push(`sources: ${s.id} upstream path missing`);
    if (s.via !== 'merged' && !s.version) warnings.push(`sources: ${s.id} version empty`);
  }
  // 注册表声明的作者应覆盖 sources 中该模块的全部作者
  for (const s of list) {
    const m = mods.get(s.module);
    if (!m) continue;
    for (const a of s.authors || []) if (!m.authors.includes(a)) errors.push(`sources: ${s.id} author ${a} missing in module ${s.module} authors`);
  }
  return { errors, warnings };
}

export function paths(root) {
  return {
    root,
    pkg: path.join(root, 'package.json'),
    corePkg: path.join(root, 'packages', 'core', 'package.json'),
    extPkg: path.join(root, 'apps', 'extension', 'package.json'),
    registry: path.join(root, 'features.index.json'),
    manifest: path.join(root, 'apps', 'extension', 'manifest.base.json'),
    sources: path.join(root, 'upstream', 'sources.json'),
    generated: path.join(root, 'packages', 'core', 'src', 'registry.generated.ts'),
    versionFile: path.join(root, 'packages', 'core', 'src', 'version.ts'),
    changelog: path.join(root, 'CHANGELOG.md'),
    notice: path.join(root, 'NOTICE'),
    i18nDir: path.join(root, 'packages', 'core', 'i18n'),
    localesDir: path.join(root, 'apps', 'extension', 'public', '_locales'),
    themeDir: path.join(root, 'apps', 'extension', 'public', 'theme'),
    coreDir: path.join(root, 'packages', 'core', 'src'),
    extDir: path.join(root, 'apps', 'extension'),
  };
}