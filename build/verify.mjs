// Repository verification: bun build/verify.mjs [--root <dir>]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readJson, validate, validateSources, paths, DOMAINS, LICENSES } from './lib/registry-check.mjs';
import { renderRegistry } from './registry.mjs';
import { renderNotice } from './notice.mjs';
import { buildI18n } from './i18n.mjs';

const ROOT = process.argv.includes('--root')
  ? process.argv[process.argv.indexOf('--root') + 1]
  : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const results = [];
const ok = (name, detail = '') => results.push({ level: 'ok', name, detail });
const bad = (name, detail = '') => results.push({ level: 'err', name, detail });
const warn = (name, detail = '') => results.push({ level: 'warn', name, detail });

const stripBom = (s) => s.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
const readText = (f) => (fs.existsSync(f) ? stripBom(fs.readFileSync(f, 'utf8')) : '');
const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

function checkVersion(P) {
  const pkg = readJson(P.pkg);
  const corePkg = readJson(P.corePkg);
  const extPkg = readJson(P.extPkg);
  const reg = readJson(P.registry);
  const man = readJson(P.manifest);
  const ch = readText(P.changelog);
  const m = ch.match(/^##\s+\[?v?([0-9]+\.[0-9]+\.[0-9]+)/m);
  const list = [
    ['package.json', pkg.version],
    ['packages/core/package.json', corePkg.version],
    ['apps/extension/package.json', extPkg.version],
    ['features.index.json', reg.version],
    ['apps/extension/manifest.base.json', man.version],
  ];
  const uniq = new Set(list.map((x) => x[1]));
  if (uniq.size !== 1) bad('version', list.map((x) => `${x[0]}=${x[1]}`).join(' '));
  else if (!m || m[1] !== pkg.version) bad('version/changelog', `CHANGELOG top=${m ? m[1] : 'none'} expect ${pkg.version}`);
  else ok('version', `${pkg.version} (workspaces / registry / manifest / CHANGELOG)`);
  return pkg.version;
}

function checkPermissions(P) {
  const man = readJson(P.manifest);
  const errs = [];
  const req = Array.isArray(man.permissions) ? man.permissions : [];
  const host = Array.isArray(man.host_permissions) ? man.host_permissions : [];
  const opt = Array.isArray(man.optional_host_permissions) ? man.optional_host_permissions : [];
  const findDup = (arr) => arr.filter((v, i) => arr.indexOf(v) !== i);
  for (const d of findDup(req)) errs.push(`duplicate permission: ${d}`);
  for (const d of findDup(host)) errs.push(`duplicate host_permission: ${d}`);
  for (const d of findDup(opt)) errs.push(`duplicate optional_host_permission: ${d}`);

  const coveredByRequired = (p) => host.some((h) => {
    if (h === p) return true;
    if (h === 'http://*/*' && p.startsWith('http://')) return true;
    if (h === 'https://*/*' && p.startsWith('https://')) return true;
    if (h === '<all_urls>') return true;
    return false;
  });
  for (const p of opt) {
    if (coveredByRequired(p)) errs.push(`optional_host_permission '${p}' is redundant with required host_permissions`);
  }
  if (host.includes('http://*/*')) for (const h of host) if (h !== 'http://*/*' && h.startsWith('http://')) errs.push(`redundant host_permission '${h}' covered by http://*/*`);
  if (host.includes('https://*/*')) for (const h of host) if (h !== 'https://*/*' && h.startsWith('https://')) errs.push(`redundant host_permission '${h}' covered by https://*/*`);

  if (errs.length) for (const e of errs) bad('manifest.perms', e);
  else ok('manifest.perms', `permissions ${req.length} · host_permissions [${host.join(', ')}]`);
}

function walkFiles(dir, pred) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walkFiles(p, pred));
    else if (pred(p, e.name)) out.push(p);
  }
  return out;
}

function main() {
  const P = paths(ROOT);
  console.log(`SteamPlus verify @ ${ROOT}\n`);

  const version = checkVersion(P);
  checkPermissions(P);

  // 1) Registry
  const reg = readJson(P.registry);
  const r = validate(reg);
  for (const e of r.errors) bad('registry', e);
  for (const w of r.warnings) warn('registry', w);
  if (!r.errors.length) ok('registry', `${r.stats.features} features / ${r.stats.modules} modules / ${r.stats.pages} pages · split ${JSON.stringify(r.stats.bySplit)} · load ${JSON.stringify(r.stats.byLoad)}`);

  // 2) Upstream sources manifest
  if (!fs.existsSync(P.sources)) bad('sources', 'upstream/sources.json missing');
  else {
    const s = validateSources(reg, readJson(P.sources));
    for (const e of s.errors) bad('sources', e);
    for (const w of s.warnings) warn('sources', w);
    if (!s.errors.length) ok('sources', `${readJson(P.sources).sources.length} upstream entries`);
  }

  // 3) Generated registry
  const gen = renderRegistry(ROOT);
  const onDisk = readText(P.generated);
  if (!onDisk) bad('registry.generated', 'missing — run bun run registry');
  else if (onDisk !== gen.text) bad('registry.generated', 'out of date — run bun run registry');
  else ok('registry.generated', 'up to date');

  // 4) NOTICE
  const notice = readText(P.notice);
  if (!notice) bad('notice', 'NOTICE missing — run bun run notice');
  else if (notice !== renderNotice(ROOT)) bad('notice', 'out of date — run bun run notice');
  else ok('notice', 'matches registry');

  // 5) i18n
  const i18n = buildI18n(ROOT, { check: true });
  const zhDisk = readText(path.join(P.i18nDir, 'zh-CN.json'));
  const enDisk = readText(path.join(P.i18nDir, 'en-US.json'));
  if (!zhDisk) bad('i18n', 'packages/core/i18n/zh-CN.json missing');
  else if (zhDisk !== JSON.stringify(i18n.zh, null, 2) + '\n') bad('i18n', 'zh-CN.json out of date — run bun run i18n');
  else if (i18n.report.zhCovered !== i18n.report.zhGenerated) bad('i18n', `zh coverage ${i18n.report.zhCovered}/${i18n.report.zhGenerated}`);
  else ok('i18n.zh', `${i18n.report.zhCovered}/${i18n.report.zhGenerated} keys`);
  if (!enDisk) bad('i18n', 'packages/core/i18n/en-US.json missing');
  else {
    const cov = i18n.report.enUiCovered / i18n.report.enUiTotal;
    const detail = `ui ${i18n.report.enUiCovered}/${i18n.report.enUiTotal} · module/feature names ${i18n.report.enFeatureNames}/${i18n.report.enFeatureTotal}`;
    if (cov < 0.6) bad('i18n.en', `ui coverage ${(cov * 100).toFixed(0)}% < 60%`);
    else ok('i18n.en', detail);
  }
  for (const loc of ['zh_CN', 'en_US']) {
    if (!fs.existsSync(path.join(P.localesDir, loc, 'messages.json'))) bad('_locales', `${loc}/messages.json missing — run bun run i18n`);
  }
  if (fs.existsSync(path.join(P.localesDir, 'zh_CN', 'messages.json'))) ok('_locales', 'zh_CN / en_US');

  // 6) Theme profiles
  for (const d of DOMAINS) {
    const f = path.join(P.themeDir, 'profiles', `${d}.css`);
    if (!fs.existsSync(f)) bad('theme', `profiles/${d}.css missing`);
  }
  if (DOMAINS.every((d) => fs.existsSync(path.join(P.themeDir, 'profiles', `${d}.css`)))) ok('theme.profiles', DOMAINS.join(' / '));

  // 7) Licenses: our own code is MIT; upstream modules keep their own license (family is GPLv3)
  const badLic = [...reg.modules, ...reg.features].filter((x) => !LICENSES.includes(x.license));
  if (badLic.length) {
    bad('license', `${badLic.length} items outside ${LICENSES.join('/')}: ${badLic.map((x) => x.id).join(',')}`);
  } else {
    const licCount = {};
    for (const f of reg.features) licCount[f.license] = (licCount[f.license] || 0) + 1;
    const copyleft = reg.modules.filter((m) => m.license !== 'MIT').map((m) => m.id);
    ok('license', `${Object.entries(licCount).map(([k, v]) => `${k} × ${v}`).join(' · ')}${copyleft.length ? ` (copyleft: ${copyleft.join(', ')} — the packaged extension is offered under GPL-3.0)` : ''}`);
  }

  // 7.1) Syntax check across TS/TSX/JS/MJS files via Bun.Transpiler (parse only, never executes)
  {
    const isSource = (_p, name) => /\.(ts|tsx|js|mjs)$/.test(name) && !name.endsWith('.d.ts');
    const files = [
      ...walkFiles(P.coreDir, isSource),
      ...walkFiles(path.join(P.extDir, 'src'), isSource),
      ...walkFiles(path.join(P.extDir, 'entrypoints'), isSource),
      ...walkFiles(path.join(ROOT, 'build'), isSource),
    ];
    const transpilers = {
      js: new Bun.Transpiler({ loader: 'js' }),
      mjs: new Bun.Transpiler({ loader: 'js' }),
      ts: new Bun.Transpiler({ loader: 'ts' }),
      tsx: new Bun.Transpiler({ loader: 'tsx' }),
    };
    const bads = [];
    for (const f of files) {
      if (f.endsWith('registry.generated.ts')) continue;
      const ext = path.extname(f).slice(1);
      const tr = transpilers[ext] || transpilers.ts;
      try { tr.transformSync(fs.readFileSync(f, 'utf8')); }
      catch (e) { bads.push(`${path.relative(ROOT, f)} (${e.message})`); }
    }
    if (bads.length) bad('syntax', `syntax check failed: ${bads.join(', ')}`);
    else ok('syntax', `${files.length - 1} TS/TSX/JS/MJS files checked`);
  }

  // 7.5) packages/core/src/version.ts matches package.json
  const vm = fs.existsSync(P.versionFile) ? readText(P.versionFile).match(/export const VERSION\s*=\s*['"]([^'"]+)['"]/) : null;
  if (!vm) bad('version.ts', 'packages/core/src/version.ts missing or has no VERSION export');
  else if (vm[1] !== version) bad('version.ts', `VERSION=${vm[1]} expect ${version}`);
  else ok('version.ts', vm[1]);

  // 7.6) Core boundaries & line limits
  const coreLimits = { 'gate.ts': 500, 'hud.ts': 500 };
  for (const f of fs.readdirSync(P.coreDir)) {
    if (!f.endsWith('.ts') || f === 'registry.generated.ts' || f === 'chains.ts') continue;
    const t = readText(path.join(P.coreDir, f));
    const code = stripComments(t);
    const lines = t.split('\n').length;
    const cap = coreLimits[f] || 400;
    if (lines > cap) bad('limits', `packages/core/src/${f} has ${lines} lines > ${cap}`);
    if (/\b(document|window)\./.test(code)) bad('layers', `packages/core/src/${f} touches DOM globals directly`);
    if (/\bchrome\./.test(code)) bad('layers', `packages/core/src/${f} uses chrome.* directly`);
    for (const m of t.matchAll(/from\s+['"]([^'"]+)['"]/g)) {
      if (!m[1].startsWith('./')) bad('layers', `packages/core/src/${f} imports external module ${m[1]}`);
    }
  }
  ok('core.layers', 'packages/core has no chrome.* or DOM global access');

  // 7.7) Platform and background boundaries
  for (const dir of ['platform', 'background']) {
    const dp = path.join(P.extDir, 'src', dir);
    if (!fs.existsSync(dp)) { bad('layers', `apps/extension/src/${dir} missing`); continue; }
    for (const f of fs.readdirSync(dp)) {
      if (!f.endsWith('.ts')) continue;
      const t = readText(path.join(dp, f));
      const lines = t.split('\n').length;
      if (lines > 400) bad('limits', `apps/extension/src/${dir}/${f} has ${lines} lines > 400`);
      if (dir === 'platform') {
        for (const m of t.matchAll(/from\s+['"]([^'"]+)['"]/g)) {
          if (!m[1].startsWith('./') && !m[1].startsWith('@steamplus/core')) {
            bad('layers', `apps/extension/src/platform/${f} imports outside core/platform: ${m[1]}`);
          }
        }
      }
    }
  }
  ok('limits', 'core ≤400 (gate/hud ≤500) · platform/background ≤400');

  // 7.8) UI layer & WXT HTML entrypoints: no direct chrome.* calls
  const uiFiles = [
    ...walkFiles(path.join(P.extDir, 'src', 'ui'), (_p, n) => /\.(ts|tsx)$/.test(n)),
    ...['popup', 'settings', 'help', 'about'].flatMap((ep) =>
      walkFiles(path.join(P.extDir, 'entrypoints', ep), (_p, n) => /\.(ts|tsx)$/.test(n)),
    ),
  ];
  for (const f of uiFiles) {
    const t = readText(f);
    const code = stripComments(t);
    if (/\bchrome\b/.test(code)) bad('layers', `${path.relative(ROOT, f)} touches chrome.* directly (use src/platform)`);
    const lines = t.split('\n').length;
    if (lines > 500) bad('limits', `${path.relative(ROOT, f)} has ${lines} lines > 500`);
  }
  const needEntrypoints = [
    'entrypoints/popup/index.html',
    'entrypoints/popup/main.tsx',
    'entrypoints/settings/index.html',
    'entrypoints/settings/main.tsx',
    'entrypoints/help/index.html',
    'entrypoints/help/main.tsx',
    'entrypoints/about/index.html',
    'entrypoints/about/main.tsx',
    'entrypoints/background.ts',
    'entrypoints/bridge.content.ts',
    'entrypoints/boot.content.ts',
  ];
  const missEp = needEntrypoints.filter((rel) => !fs.existsSync(path.join(P.extDir, rel)));
  if (missEp.length) bad('ui', `missing WXT entrypoints: ${missEp.join(', ')}`);
  else ok('ui', 'WXT popup / settings / help / about / background / content entrypoints present · no direct chrome.* in UI');

  // 8) Legacy root src/ cleanup guard
  if (fs.existsSync(path.join(ROOT, 'src')) || fs.existsSync(path.join(ROOT, '_locales'))) {
    bad('layout', 'legacy root src/ or _locales/ directory still present; keep code in packages/core and apps/extension');
  } else {
    ok('layout', 'clean monorepo layout (packages/core + apps/extension)');
  }

  // 9) Documentation contract
  for (const d of ['ARCHITECTURE.md', 'docs/architecture/feature-switching.md', 'docs/architecture/upstream-build.md']) {
    if (!fs.existsSync(path.join(P.root, d))) warn('docs', `${d} missing`);
  }

  const icon = { ok: '✓', err: '✗', warn: '!' };
  for (const x of results) {
    if (x.level === 'ok') continue;
    console.log(`  ${icon[x.level]} ${x.name}: ${x.detail}`);
  }
  console.log('');
  console.log(results.filter((x) => x.level === 'ok').map((x) => `  ✓ ${x.name.padEnd(20)} ${x.detail}`).join('\n'));
  const errs = results.filter((x) => x.level === 'err').length;
  const warns = results.filter((x) => x.level === 'warn').length;
  console.log(`\n${errs} error(s), ${warns} warning(s) · version ${version}`);
  if (errs) process.exitCode = 1;
}

main();
