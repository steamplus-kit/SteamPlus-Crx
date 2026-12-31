// 一条命令调试构建（SteamPlus）：
//   bun build/debug.mjs [--offline] [--no-browser] [--browsers=chrome,edge] [--skip-tests]
// 步骤：第三方依赖缓存 → 上游来源清单 → 注册表/i18n/NOTICE 生成 → 总校验 → 单测
//       → 调试包（dist/steamplus-crx-<版本>-debug + zip）→ 浏览器 CDP 冒烟（Chrome / Edge）→ 汇总报告
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { ensureVendorDeps } from './vendor-deps.mjs';
import { buildSources } from './sources.mjs';
import { buildDebugPack } from './debug-pack.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const OFFLINE = args.includes('--offline');
const NO_BROWSER = args.includes('--no-browser');
const SKIP_TESTS = args.includes('--skip-tests');
const BROWSERS = (args.find((a) => a.startsWith('--browsers=')) || '--browsers=chrome,edge')
  .slice('--browsers='.length).split(',').map((s) => s.trim()).filter(Boolean);

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const REPORT_ROOT = path.join(ROOT, 'dist', 'debug-report');
const steps = [];
const started = Date.now();

function log(msg) { console.log(`[debug] ${msg}`); }

function runNode(label, scriptArgs, extraEnv = {}) {
  const t0 = Date.now();
  log(`▶ ${label}`);
  const r = spawnSync(process.execPath, scriptArgs, { cwd: ROOT, stdio: 'inherit', env: { ...process.env, ...extraEnv } });
  const ok = r.status === 0;
  steps.push({ step: label, ok, exitCode: r.status, ms: Date.now() - t0 });
  if (!ok) log(`✗ ${label} 失败（exit ${r.status}）`);
  return ok;
}

function writeSources() {
  const next = buildSources();
  const file = path.join(ROOT, 'upstream', 'sources.json');
  fs.writeFileSync(file, JSON.stringify(next, null, 2) + '\n', 'utf8');
  const up = next.sources.filter((s) => s.via === 'upstream').length;
  const ext = next.sources.filter((s) => s.via === 'external-repo').length;
  steps.push({ step: 'sources', ok: true, exitCode: 0, ms: 0, detail: `${next.sources.length} 条（上游 ${up} / 外部仓库 ${ext}）` });
  log(`▶ sources · ${next.sources.length} 条（上游 ${up} / 外部仓库 ${ext} / 旧脚本 ${next.sources.length - up - ext}）`);
  for (const w of next.warnings) log(`  ! ${w}`);
  return true;
}

let failed = false;
const fail = (msg) => { failed = true; log(`✗ ${msg}`); };

// 1. 第三方依赖缓存
try {
  const v = await ensureVendorDeps({ offline: OFFLINE, log });
  steps.push({ step: 'vendor', ok: true, exitCode: 0, ms: 0, detail: v.deps.map((d) => d.file).join(', ') });
  log(`▶ vendor · ${v.deps.map((d) => `${d.file}(${d.bytes}B)`).join(', ')}`);
} catch (e) {
  steps.push({ step: 'vendor', ok: false, exitCode: 1, ms: 0, detail: e.message });
  fail(`第三方依赖：${e.message}`);
}

// 2. 来源清单 + 生成物
if (!failed) {
  try { writeSources(); } catch (e) { steps.push({ step: 'sources', ok: false, exitCode: 1, ms: 0, detail: e.message }); fail(`来源清单：${e.message}`); }
}
if (!failed && !runNode('registry', ['build/registry.mjs'])) fail('注册表生成失败');
if (!failed && !runNode('i18n', ['build/i18n.mjs'])) fail('i18n 生成失败');
if (!failed && !runNode('notice', ['build/notice.mjs'])) fail('NOTICE 生成失败');

// 3. 校验 + 单测
if (!failed && !runNode('verify', ['build/verify.mjs'])) fail('总校验未通过');
if (!failed && !SKIP_TESTS && !runNode('test', ['test', '--timeout', '60000', './tests/registry.spec.mjs', './tests/core.spec.mjs', './tests/migrate.spec.mjs', './tests/boot.spec.mjs'])) fail('单元测试未通过');

// 4. 调试包
let packInfo = null;
if (!failed) {
  try {
    const t0 = Date.now();
    packInfo = buildDebugPack();
    steps.push({ step: 'pack', ok: true, exitCode: 0, ms: Date.now() - t0, detail: `${packInfo.name} · zip ${packInfo.zipMB} MB` });
  } catch (e) {
    steps.push({ step: 'pack', ok: false, exitCode: 1, ms: 0, detail: e.message });
    fail(`调试包：${e.message}`);
  }
}

// 5. 浏览器冒烟
const browserReports = [];
if (!failed && !NO_BROWSER) {
  for (const b of BROWSERS) {
    const dir = path.join(REPORT_ROOT, b);
    fs.rmSync(dir, { recursive: true, force: true });
    const t0 = Date.now();
    log(`▶ smoke:${b}`);
    const r = spawnSync(process.execPath, ['scripts/verify-browser-cdp.mjs'], {
      cwd: ROOT, stdio: 'inherit', env: { ...process.env, SP_BROWSER: b },
    });
    const ms = Date.now() - t0;
    let report = null;
    const reportFile = path.join(dir, 'report.json');
    if (fs.existsSync(reportFile)) { try { report = JSON.parse(fs.readFileSync(reportFile, 'utf8')); } catch (_) { /* ignore */ } }
    if (r.status === 2) {
      // 未安装该浏览器：记为跳过，不阻断
      steps.push({ step: `smoke:${b}`, ok: true, skipped: true, exitCode: 2, ms, detail: '未找到浏览器可执行文件，已跳过' });
      browserReports.push({ browser: b, skipped: true, reason: 'binary not found' });
      log(`! smoke:${b} 跳过（未找到浏览器）`);
      continue;
    }
    const ok = r.status === 0 && report && report.fail === 0;
    steps.push({ step: `smoke:${b}`, ok, exitCode: r.status, ms, detail: report ? `${report.pass}/${report.total} 通过` : '无报告' });
    browserReports.push(report || { browser: b, ok: false, reason: `exit ${r.status}` });
    if (!ok) fail(`浏览器冒烟 ${b} 未通过`);
  }
}

// 6. 汇总报告
fs.mkdirSync(REPORT_ROOT, { recursive: true });
const summary = {
  schema: 1,
  version: pkg.version,
  ok: !failed,
  offline: OFFLINE,
  browsers: BROWSERS,
  startedAt: new Date(started).toISOString(),
  durationMs: Date.now() - started,
  pack: packInfo ? { name: packInfo.name, out: packInfo.out, zip: packInfo.zip, zipMB: packInfo.zipMB, chains: packInfo.upstream.chains, sharedChains: packInfo.upstream.sharedChains } : null,
  steps,
  browserReports: browserReports.map((r) => (r && r.results ? { browser: r.browser, loadMode: r.loadMode, total: r.total, pass: r.pass, fail: r.fail, ok: r.ok, shotsDir: r.shotsDir } : r)),
};
fs.writeFileSync(path.join(REPORT_ROOT, 'summary.json'), JSON.stringify(summary, null, 2) + '\n', 'utf8');
const mdLines = [
  '# SteamPlus 调试构建汇总',
  '',
  `- 版本：${pkg.version}`,
  `- 结果：${failed ? '失败' : '通过'}`,
  `- 用时：${(summary.durationMs / 1000).toFixed(1)}s`,
  packInfo ? `- 调试包：\`${packInfo.out}\`（zip ${packInfo.zipMB} MB · 上游链 ${packInfo.upstream.chains}+${packInfo.upstream.sharedChains}）` : '- 调试包：未生成',
  '',
  '| 步骤 | 结果 | 详情 |',
  '| --- | --- | --- |',
  ...steps.map((s) => `| ${s.step} | ${s.skipped ? '跳过' : (s.ok ? '通过' : '失败')} | ${String(s.detail || '').replace(/\|/g, '\\|').slice(0, 120)} |`),
  '',
];
for (const b of browserReports) {
  if (!b || b.skipped) { mdLines.push(`- ${b && b.browser ? b.browser : '?'}：跳过（${b && b.reason ? b.reason : '未知'}）`); continue; }
  mdLines.push(`- ${b.browser}：${b.pass}/${b.total} 通过${b.fail ? `，${b.fail} 失败` : ''}（加载方式 ${b.loadMode}，截图 \`${b.shotsDir}\`）`);
}
fs.writeFileSync(path.join(REPORT_ROOT, 'summary.md'), mdLines.join('\n') + '\n', 'utf8');

log('');
log(failed ? '构建失败，详见 dist/debug-report/summary.md' : '构建通过');
log(`报告：${path.join(REPORT_ROOT, 'summary.md')}`);
if (packInfo) log(`调试包：${packInfo.out}`);
process.exitCode = failed ? 1 : 0;
