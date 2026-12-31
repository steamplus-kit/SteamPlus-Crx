// 构建期总校验：bun build/verify.mjs [--root <dir>]
// 任何一条 ✗ 即退出码 1；! 为警告不阻断。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readJson, validate, validateSources, paths, DOMAINS } from './lib/registry-check.mjs';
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

function checkVersion(P) {
  const pkg = readJson(P.pkg);
  const reg = readJson(P.registry);
  const man = readJson(P.manifest);
  const ch = readText(P.changelog);
  const m = ch.match(/^##\s+\[?v?([0-9]+\.[0-9]+\.[0-9]+)/m);
  const list = [['package.json', pkg.version], ['features.index.json', reg.version], ['manifest.base.json', man.version]];
  const uniq = new Set(list.map((x) => x[1]));
  if (uniq.size !== 1) bad('version', list.map((x) => `${x[0]}=${x[1]}`).join(' '));
  else if (!m || m[1] !== pkg.version) bad('version/changelog', `CHANGELOG top=${m ? m[1] : 'none'} expect ${pkg.version}`);
  else ok('version', `${pkg.version} (package / registry / manifest / CHANGELOG)`);
  return pkg.version;
}

/** 权限声明自检：防止 optional_host_permissions 与 host_permissions 重复（浏览器报 redundant permission 警告）及子项冗余 */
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
  else ok('manifest.perms', `permissions ${req.length} · host_permissions [${host.join(', ')}] · no redundant optional host permissions`);
}

function main() {
  const P = paths(ROOT);
  console.log(`SteamPlus verify @ ${ROOT}\n`);

  const version = checkVersion(P);
  checkPermissions(P);

  // 1) 注册表
  const reg = readJson(P.registry);
  const r = validate(reg);
  for (const e of r.errors) bad('registry', e);
  for (const w of r.warnings) warn('registry', w);
  if (!r.errors.length) ok('registry', `${r.stats.features} features / ${r.stats.modules} modules / ${r.stats.pages} pages · split ${JSON.stringify(r.stats.bySplit)} · load ${JSON.stringify(r.stats.byLoad)}`);

  // 2) 来源
  if (!fs.existsSync(P.sources)) bad('sources', 'upstream/sources.json missing');
  else {
    const s = validateSources(reg, readJson(P.sources));
    for (const e of s.errors) bad('sources', e);
    for (const w of s.warnings) warn('sources', w);
    if (!s.errors.length) ok('sources', `${readJson(P.sources).sources.length} upstream entries`);
  }

  // 3) 生成物一致性
  const gen = renderRegistry(ROOT);
  const onDisk = readText(P.generated);
  if (!onDisk) bad('registry.generated', 'missing — run bun build/registry.mjs');
  else if (onDisk !== gen.text) bad('registry.generated', 'out of date — run bun build/registry.mjs');
  else ok('registry.generated', 'up to date');

  // 4) NOTICE
  const notice = readText(P.notice);
  if (!notice) bad('notice', 'NOTICE missing — run bun build/notice.mjs');
  else if (notice !== renderNotice(ROOT)) bad('notice', 'out of date — run bun build/notice.mjs');
  else ok('notice', 'matches registry');

  // 5) i18n
  const i18n = buildI18n(ROOT, { check: true });
  const zhDisk = readText(path.join(P.i18nDir, 'zh-CN.json'));
  const enDisk = readText(path.join(P.i18nDir, 'en-US.json'));
  if (!zhDisk) bad('i18n', 'src/i18n/zh-CN.json missing');
  else if (zhDisk !== JSON.stringify(i18n.zh, null, 2) + '\n') bad('i18n', 'zh-CN.json out of date — run bun build/i18n.mjs');
  else if (i18n.report.zhCovered !== i18n.report.zhGenerated) bad('i18n', `zh coverage ${i18n.report.zhCovered}/${i18n.report.zhGenerated}`);
  else ok('i18n.zh', `${i18n.report.zhCovered}/${i18n.report.zhGenerated} keys`);
  if (!enDisk) bad('i18n', 'src/i18n/en-US.json missing');
  else {
    const cov = i18n.report.enUiCovered / i18n.report.enUiTotal;
    const detail = `ui ${i18n.report.enUiCovered}/${i18n.report.enUiTotal} · module/feature names ${i18n.report.enFeatureNames}/${i18n.report.enFeatureTotal}`;
    if (cov < 0.6) bad('i18n.en', `ui coverage ${(cov * 100).toFixed(0)}% < 60%`);
    else ok('i18n.en', detail);
    if (i18n.report.enFeatureNames < i18n.report.enFeatureTotal) warn('i18n.en', `feature names fallback to zh-CN: ${i18n.report.enFeatureTotal - i18n.report.enFeatureNames}`);
  }
  for (const loc of ['zh_CN', 'en_US']) {
    if (!fs.existsSync(path.join(P.root, '_locales', loc, 'messages.json'))) bad('_locales', `${loc}/messages.json missing — run bun build/i18n.mjs`);
  }
  if (fs.existsSync(path.join(P.root, '_locales', 'zh_CN', 'messages.json'))) ok('_locales', 'zh_CN / en_US');

  // 6) 主题 profile 覆盖（每个域一份文件）
  for (const d of DOMAINS) {
    const f = path.join(P.themeDir, 'profiles', `${d}.css`);
    if (!fs.existsSync(f)) bad('theme', `profiles/${d}.css missing`);
  }
  if (DOMAINS.every((d) => fs.existsSync(path.join(P.themeDir, 'profiles', `${d}.css`)))) ok('theme.profiles', DOMAINS.join(' / '));

  // 7) 许可
  const nonMit = reg.features.filter((f) => f.license !== 'MIT');
  if (nonMit.length) bad('license', `${nonMit.length} features non-MIT: ${nonMit.map((f) => f.id).join(',')}`);
  else ok('license', `MIT × ${reg.features.length}`);

  // 7.1) JS 语法检查（Bun.Transpiler 只解析不执行；bun --check 会直接运行文件）
  {
    const files = [];
    const walk = (d) => {
      if (!fs.existsSync(d)) return;
      for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        const p = path.join(d, e.name);
        if (e.isDirectory()) walk(p); else if (e.name.endsWith('.js') || e.name.endsWith('.mjs')) files.push(p);
      }
    };
    walk(path.join(ROOT, 'src'));
    walk(path.join(ROOT, 'build'));
    const bads = [];
    const transpiler = new Bun.Transpiler({ loader: 'js' });
    for (const f of files) {
      if (f.endsWith('registry.generated.js')) continue;
      try { transpiler.transformSync(fs.readFileSync(f, 'utf8')); } catch (e) { bads.push(path.relative(ROOT, f)); }
    }
    if (bads.length) bad('syntax', `syntax check failed: ${bads.join(', ')}`);
    else ok('syntax', `${files.length - 1} JS/MJS files checked`);
  }

  // 7.5) src/core/version.js 与 package.json 一致
  const vfile = path.join(ROOT, 'src', 'core', 'version.js');
  const vm = fs.existsSync(vfile) ? readText(vfile).match(/export const VERSION\s*=\s*['"]([^'"]+)['"]/) : null;
  if (!vm) bad('version.js', 'src/core/version.js missing or has no VERSION export');
  else if (vm[1] !== version) bad('version.js', `VERSION=${vm[1]} expect ${version}`);
  else ok('version.js', vm[1]);

  // 7.6) 文件行数上限（core 400 / gate+hud 500）与 import 方向
  const limits = { 'gate.js': 500, 'hud.js': 500 };
  for (const dir of ['core', 'platform', 'background']) {
    const dp = path.join(ROOT, 'src', dir);
    if (!fs.existsSync(dp)) continue;
    for (const f of fs.readdirSync(dp)) {
      if (!f.endsWith('.js') || f === 'registry.generated.js') continue;
      const t = readText(path.join(dp, f));
      const code = t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
      const lines = t.split('\n').length;
      const cap = dir === 'core' ? (limits[f] || 400) : 400;
      if (lines > cap) bad('limits', `src/${dir}/${f} has ${lines} lines > ${cap}`);
      if (dir === 'core') {
        if (/\b(document|window)\./.test(code)) bad('layers', `src/core/${f} touches DOM globals directly (inject doc)`);
        for (const m of t.matchAll(/from\s+['"]([^'"]+)['"]/g)) {
          if (!m[1].startsWith('./')) bad('layers', `src/core/${f} imports non-core module ${m[1]}`);
        }
      }
      if (dir === 'platform') {
        for (const m of t.matchAll(/from\s+['"]([^'"]+)['"]/g)) {
          if (!m[1].startsWith('./') && !m[1].startsWith('../core/')) bad('layers', `src/platform/${f} imports outside core/platform: ${m[1]}`);
        }
      }
    }
  }
  ok('limits', 'core ≤400 (gate/hud ≤500) · platform/background ≤400');

  // 7.7) UI 层：不得直接访问 chrome.*（统一走 src/platform）；必备页面齐全；行数 ≤400
  const uiDir = path.join(ROOT, 'src', 'ui');
  if (fs.existsSync(uiDir)) {
    for (const f of fs.readdirSync(uiDir)) {
      if (!f.endsWith('.js')) continue;
      const code = readText(path.join(uiDir, f)).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
      if (/\bchrome\b/.test(code)) bad('layers', `src/ui/${f} touches chrome.* directly (use src/platform)`);
      const lines = readText(path.join(uiDir, f)).split('\n').length;
      if (lines > 400) bad('limits', `src/ui/${f} has ${lines} lines > 400`);
    }
    const need = ['popup.html', 'popup.js', 'settings.html', 'settings.js', 'about.html', 'about.js', 'help.html', 'help.js', 'ui.css'];
    const miss = need.filter((f) => !fs.existsSync(path.join(uiDir, f)));
    if (miss.length) bad('ui', `missing: ${miss.join(', ')}`);
    else ok('ui', 'popup / settings / about / help present · no direct chrome.* in ui/');
  } else bad('ui', 'src/ui missing');

  // 8) 分层约束：src/core 非生成文件不得出现 chrome.*；build 脚本只允许 node: 内置模块
  if (fs.existsSync(path.join(ROOT, 'src', 'core'))) {
    for (const f of fs.readdirSync(path.join(ROOT, 'src', 'core'))) {
      if (!f.endsWith('.js') || f === 'registry.generated.js') continue;
      const t = readText(path.join(ROOT, 'src', 'core', f)).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
      if (/\bchrome\./.test(t)) bad('layers', `src/core/${f} uses chrome.* (must go through src/platform)`);
    }
    ok('layers', 'src/core has no chrome.* access');
  }
  if (fs.existsSync(path.join(ROOT, 'src', 'platform'))) {
    for (const f of fs.readdirSync(path.join(ROOT, 'src', 'platform'))) {
      if (!f.endsWith('.js')) continue;
      if (/\bimport\s.+from\s+['"]\.\.\/(features|ui)\//.test(readText(path.join(ROOT, 'src', 'platform', f)))) bad('layers', `src/platform/${f} imports features/ui (reverse dependency)`);
    }
  }

  // 9) 文档契约
  for (const d of ['ARCHITECTURE.md', 'docs/architecture/feature-switching.md', 'docs/architecture/upstream-build.md']) {
    if (!fs.existsSync(path.join(P.root, d))) warn('docs', `${d} missing`);
  }

  // ---- report ----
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