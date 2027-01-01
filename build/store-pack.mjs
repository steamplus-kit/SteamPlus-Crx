// Production store package builder for Chrome Web Store and Microsoft Edge Add-ons (MV3).
// Builds SEPARATE unpacked directories and zips per target store so each store's manifest and
// localized _locales/*/messages.json descriptions never reference another browser or local-update channel.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { syncUpstream } from './sync-upstream.mjs';
import { applyUpstreamManifestScripts } from './debug-pack.mjs';
import { createZip } from './zip-pack.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WXT_OUT = path.join(ROOT, 'apps', 'extension', '.output', 'chrome-mv3');
const STORE_ROOT = path.join(ROOT, 'dist', 'store');

// Per-store, per-locale package descriptions (manifest description = "__MSG_extDesc__", limit 132 chars per locale).
// Edge descriptions mention ONLY Microsoft Edge (zero "chrom"/competitor substrings).
export const STORE_LOCALE_COPY = Object.freeze({
  edge: Object.freeze({
    zh_CN: Object.freeze({
      extName: 'SteamPlus — Steam 增强工具箱',
      extDesc: '专为 Microsoft Edge 打造的 Steam 商店与社区增强工具箱，113 项功能按功能点独立开关。',
    }),
    en_US: Object.freeze({
      extName: 'SteamPlus — Steam Enhancement Toolkit',
      extDesc: 'Steam Store and Community toolkit built for Microsoft Edge, with 113 per-feature switches and a Social Hub.',
    }),
  }),
  chrome: Object.freeze({
    zh_CN: Object.freeze({
      extName: 'SteamPlus — Steam 增强工具箱',
      extDesc: '专为 Chrome 打造的 Steam 商店与社区增强工具箱，113 项功能按功能点独立开关。',
    }),
    en_US: Object.freeze({
      extName: 'SteamPlus — Steam Enhancement Toolkit',
      extDesc: 'Steam Store and Community toolkit built for Chrome, with 113 per-feature switches and a Social Hub.',
    }),
  }),
});

// Words forbidden in a target store's package description (competitor/other-browser names).
const FORBIDDEN_PATTERNS = {
  edge: /chrom|firefox|safari|opera|brave/i,
  chrome: /firefox|safari|opera|brave|\bedge\b/i,
};

export function checkStoreDescriptionSafety(target, text) {
  const value = String(text || '').trim();
  if (!value) return { ok: false, reason: 'empty description' };
  if (value.length > 132) return { ok: false, reason: 'description exceeds 132 chars: ' + value.length };
  const re = FORBIDDEN_PATTERNS[target];
  if (re && re.test(value)) return { ok: false, reason: 'contains forbidden cross-browser term for ' + target };
  return { ok: true, length: value.length };
}

export function buildStoreLocaleMessages(target, locale) {
  const localeCopy = (STORE_LOCALE_COPY[target] || {})[locale];
  if (!localeCopy) throw new Error('Unsupported store locale target=' + target + ' locale=' + locale);
  return {
    extName: { message: localeCopy.extName },
    extDesc: { message: localeCopy.extDesc },
  };
}

export function applyStoreLocaleDescriptions(outDir, target) {
  const localesDir = path.join(outDir, '_locales');
  const applied = [];
  for (const locale of Object.keys(STORE_LOCALE_COPY[target] || {})) {
    const file = path.join(localesDir, locale, 'messages.json');
    if (!fs.existsSync(file)) throw new Error('Missing expected locale messages file: ' + file);
    const next = buildStoreLocaleMessages(target, locale);
    fs.writeFileSync(file, JSON.stringify(next, null, 2) + '\n', 'utf8');
    applied.push(locale);
  }
  return applied;
}

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const s = path.join(from, e.name);
    const d = path.join(to, e.name);
    if (e.name.endsWith('.map') || e.name === '.keep') continue;
    if (e.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

export function sanitizeStoreManifest(man) {
  const next = JSON.parse(JSON.stringify(man));
  delete next.key;
  next.description = '__MSG_extDesc__';
  return next;
}

export function validateStoreOutput(outDir, target, pkgVersion) {
  const man = JSON.parse(fs.readFileSync(path.join(outDir, 'manifest.json'), 'utf8'));
  const errors = [];
  if (man.manifest_version !== 3) errors.push('manifest_version must be 3');
  if (man.version !== pkgVersion) errors.push('version mismatch: ' + man.version + ' vs ' + pkgVersion);
  if ('key' in man) errors.push('manifest must not contain key');
  if ((man.permissions || []).includes('offscreen')) errors.push('unused offscreen permission still present');
  if (fs.existsSync(path.join(outDir, 'local-update.json'))) errors.push('store package must not contain local-update.json');
  for (const f of man.icons ? Object.values(man.icons) : []) {
    if (!fs.existsSync(path.join(outDir, f))) errors.push('missing icon file: ' + f);
  }
  for (const cs of man.content_scripts || []) {
    for (const js of cs.js || []) {
      if (!fs.existsSync(path.join(outDir, js))) errors.push('missing content script file: ' + js);
    }
  }

  // Localized description safety across every locale folder inside the package.
  const localesRoot = path.join(outDir, '_locales');
  if (!fs.existsSync(localesRoot)) errors.push('missing _locales directory');
  const locales = fs.existsSync(localesRoot) ? fs.readdirSync(localesRoot).filter((d) => fs.statSync(path.join(localesRoot, d)).isDirectory()) : [];
  const descriptionSummary = {};
  for (const locale of locales) {
    const msgPath = path.join(localesRoot, locale, 'messages.json');
    if (!fs.existsSync(msgPath)) { errors.push('missing messages.json for locale ' + locale); continue; }
    const msg = JSON.parse(fs.readFileSync(msgPath, 'utf8'));
    const desc = msg.extDesc && msg.extDesc.message;
    const check = checkStoreDescriptionSafety(target, desc);
    descriptionSummary[locale] = desc;
    if (!check.ok) errors.push(`locale ${locale} extDesc unsafe: ${check.reason}`);
  }
  const defLocale = man.default_locale || 'zh_CN';
  if (!descriptionSummary[defLocale]) errors.push('default_locale ' + defLocale + ' has no extDesc');
  // Raw manifest fields must also be free of forbidden competitor words for Edge.
  for (const raw of [String(man.description || ''), String(man.short_name || ''), String(man.action?.default_title || '')]) {
    if (FORBIDDEN_PATTERNS[target] && FORBIDDEN_PATTERNS[target].test(raw)) errors.push('raw manifest text contains forbidden term: ' + raw);
  }

  if (errors.length) throw new Error(`[${target}] Store package check failed:\n` + errors.join('\n'));
  return { manifest: man, locales: descriptionSummary };
}

const sha256 = (p) => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');

export function buildStorePack({ only } = {}) {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const targets = only ? [only] : ['chrome', 'edge'];
  for (const t of targets) if (t !== 'chrome' && t !== 'edge') throw new Error('Unknown store target: ' + t);

  // 0. Regenerate registry / i18n so bundled code and manifest embed the current package version.
  const gen = spawnSync('bun', ['run', 'prepare:gen'], { cwd: ROOT, stdio: 'inherit' });
  if (gen.status !== 0) throw new Error('prepare:gen failed with exit code ' + gen.status);

  // 1. Refresh packages/core/src/chains.ts before bundling background/content scripts.
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'sp-store-sync-'));
  try {
    syncUpstream(scratch);
  } finally {
    fs.rmSync(scratch, { recursive: true, force: true });
  }

  // 2. Run WXT production build once with fresh chain plan.
  const r = spawnSync('bun', ['run', '--cwd', 'apps/extension', 'build'], { cwd: ROOT, stdio: 'inherit' });
  if (r.status !== 0) throw new Error('WXT build failed with exit code ' + r.status);

  // 3. Assemble separate target-specific unpacked dirs and zips.
  fs.mkdirSync(STORE_ROOT, { recursive: true });
  const info = {
    version: pkg.version,
    outDirs: {},
    packages: {},
    builtAt: new Date().toISOString(),
  };

  for (const target of targets) {
    const outName = `steamplus-${pkg.version}-${target}-store`;
    const outDir = path.join(STORE_ROOT, outName);
    fs.rmSync(outDir, { recursive: true, force: true });
    copyDir(WXT_OUT, outDir);
    const syncInfo = syncUpstream(outDir);

    const manPath = path.join(outDir, 'manifest.json');
    let man = applyUpstreamManifestScripts(JSON.parse(fs.readFileSync(manPath, 'utf8')), syncInfo);
    man = sanitizeStoreManifest(man, target);
    fs.writeFileSync(manPath, JSON.stringify(man, null, 2) + '\n', 'utf8');

    const appliedLocales = applyStoreLocaleDescriptions(outDir, target);
    const checked = validateStoreOutput(outDir, target, pkg.version);

    const zipPath = path.join(STORE_ROOT, `steamplus-${pkg.version}-${target}-store.zip`);
    const zInfo = createZip(outDir, zipPath);
    info.outDirs[target] = outDir;
    info.packages[target] = {
      zip: zipPath,
      bytes: zInfo.zipBytes,
      files: zInfo.files,
      sha256: sha256(zipPath),
      permissions: checked.manifest.permissions,
      hostPermissions: checked.manifest.host_permissions,
      descriptionLocales: appliedLocales,
      descriptions: checked.locales,
      chains: syncInfo.chains,
      sharedChains: syncInfo.sharedChains,
    };
    console.log(`[store-pack] ${target}: ${outName} · ${checked.manifest.permissions.length} permissions · locales [${appliedLocales.join(', ')}] · zip ${(zInfo.zipBytes / 1048576).toFixed(2)} MB (${zInfo.files} files)`);
    for (const [loc, desc] of Object.entries(checked.locales)) console.log(`  [${target}/${loc}] ${desc}`);
    console.log('  zip:', zipPath);
  }

  fs.writeFileSync(path.join(STORE_ROOT, 'store-pack.info.json'), JSON.stringify(info, null, 2) + '\n', 'utf8');
  return info;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const onlyArg = process.argv.find((a) => a.startsWith('--only='));
  buildStorePack({ only: onlyArg ? onlyArg.slice('--only='.length) : undefined });
}
