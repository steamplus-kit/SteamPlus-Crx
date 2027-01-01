// Production store package builder for Chrome Web Store and Microsoft Edge Add-ons (MV3).
// Includes upstream script chains (same as debug pack) but never embeds extension "key" or debug-only files.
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
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const STORE_ROOT = path.join(ROOT, 'dist', 'store');
const OUT_NAME = `steamplus-${pkg.version}-store`;
const OUT_DIR = path.join(STORE_ROOT, OUT_NAME);
const WXT_OUT = path.join(ROOT, 'apps', 'extension', '.output', 'chrome-mv3');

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
  return next;
}

export function buildStorePack() {
  // 1. Refresh packages/core/src/chains.ts before bundling background/content scripts.
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'sp-store-sync-'));
  try {
    syncUpstream(scratch);
  } finally {
    fs.rmSync(scratch, { recursive: true, force: true });
  }

  // 2. Run WXT production build with fresh chain plan.
  const r = spawnSync('bun', ['run', '--cwd', 'apps/extension', 'build'], { cwd: ROOT, stdio: 'inherit' });
  if (r.status !== 0) throw new Error('WXT build failed with exit code ' + r.status);

  // 3. Assemble unpacked store extension directory.
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  copyDir(WXT_OUT, OUT_DIR);
  const syncInfo = syncUpstream(OUT_DIR);

  const manPath = path.join(OUT_DIR, 'manifest.json');
  let man = applyUpstreamManifestScripts(JSON.parse(fs.readFileSync(manPath, 'utf8')), syncInfo);
  man = sanitizeStoreManifest(man);
  fs.writeFileSync(manPath, JSON.stringify(man, null, 2) + '\n', 'utf8');

  // 4. Store-readiness assertions.
  const errors = [];
  if (man.manifest_version !== 3) errors.push('manifest_version must be 3');
  if (man.version !== pkg.version) errors.push('version mismatch: ' + man.version + ' vs ' + pkg.version);
  if ('key' in man) errors.push('manifest must not contain key');
  if ((man.permissions || []).includes('offscreen')) errors.push('unused offscreen permission still present');
  for (const f of man.icons ? Object.values(man.icons) : []) {
    if (!fs.existsSync(path.join(OUT_DIR, f))) errors.push('missing icon file: ' + f);
  }
  for (const cs of man.content_scripts || []) {
    for (const js of cs.js || []) {
      if (!fs.existsSync(path.join(OUT_DIR, js))) errors.push('missing content script file: ' + js);
    }
  }
  if (!fs.existsSync(path.join(OUT_DIR, '_locales', 'zh_CN', 'messages.json'))) errors.push('missing _locales');
  if (errors.length) throw new Error('Store manifest check failed:\n' + errors.join('\n'));

  // 5. Zip packages for both stores (identical MV3 root-level manifest layout).
  const chromeZip = path.join(STORE_ROOT, `steamplus-${pkg.version}-chrome-store.zip`);
  const edgeZip = path.join(STORE_ROOT, `steamplus-${pkg.version}-edge-store.zip`);
  const cInfo = createZip(OUT_DIR, chromeZip);
  const eInfo = createZip(OUT_DIR, edgeZip);
  const sha256 = (p) => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');

  const info = {
    version: pkg.version,
    outDir: OUT_DIR,
    permissions: man.permissions,
    hostPermissions: man.host_permissions,
    contentScriptsCount: man.content_scripts.length,
    chains: syncInfo.chains,
    sharedChains: syncInfo.sharedChains,
    packages: {
      chrome: { zip: chromeZip, bytes: cInfo.zipBytes, files: cInfo.files, sha256: sha256(chromeZip) },
      edge: { zip: edgeZip, bytes: eInfo.zipBytes, files: eInfo.files, sha256: sha256(edgeZip) },
    },
    builtAt: new Date().toISOString(),
  };
  fs.writeFileSync(path.join(STORE_ROOT, 'store-pack.info.json'), JSON.stringify(info, null, 2) + '\n', 'utf8');
  console.log(`[store-pack] ${OUT_NAME} · ${man.permissions.length} permissions · ${info.chains}+${info.sharedChains} chains · chrome/edge zip ${(cInfo.zipBytes / 1048576).toFixed(2)} MB (${cInfo.files} files)`);
  console.log('[store-pack] chrome zip:', chromeZip);
  console.log('[store-pack] edge zip:', edgeZip);
  return info;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) buildStorePack();
