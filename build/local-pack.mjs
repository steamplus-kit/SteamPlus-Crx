// Local manual-install package builder. Produces SteamPlus-local.zip with local-update.json enabled.
// Store packages keep using build/store-pack.mjs and never include local-update.json.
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
const LOCAL_ROOT = path.join(ROOT, 'dist', 'local');
const OUT_DIR = path.join(LOCAL_ROOT, `steamplus-${pkg.version}-local`);
const ZIP_PATH = path.join(LOCAL_ROOT, 'SteamPlus-local.zip');
const WXT_OUT = path.join(ROOT, 'apps', 'extension', '.output', 'chrome-mv3');

export const LOCAL_ASSET_NAME = 'SteamPlus-local.zip';
export const LOCAL_UPDATE_CONFIG_FILE = 'local-update.json';

export function buildLocalChannelConfig(env = process.env) {
  const feed = String(env.SP_UPDATE_FEED_URL || '').trim();
  if (!feed.startsWith('https://')) {
    throw new Error('Set SP_UPDATE_FEED_URL (https://...) in the environment or an untracked .env.local before running pack:local');
  }
  const base = feed.replace(/\/latest\.json(?:\?.*)?$/, '').replace(/\/+$/, '');
  return {
    channel: 'steamplus-local',
    feed,
    download: String(env.SP_UPDATE_DOWNLOAD_URL || `${base}/download/${LOCAL_ASSET_NAME}`).trim(),
    help: String(env.SP_UPDATE_HELP_URL || '').trim(),
    site: String(env.SP_UPDATE_SITE_URL || '').trim(),
  };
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

export function buildLocalPack() {
  const channelConfig = buildLocalChannelConfig();

  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'sp-local-sync-'));
  try {
    syncUpstream(scratch);
  } finally {
    fs.rmSync(scratch, { recursive: true, force: true });
  }

  const r = spawnSync('bun', ['run', '--cwd', 'apps/extension', 'build'], { cwd: ROOT, stdio: 'inherit' });
  if (r.status !== 0) throw new Error('WXT build failed with exit code ' + r.status);

  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  copyDir(WXT_OUT, OUT_DIR);
  const syncInfo = syncUpstream(OUT_DIR);

  const manPath = path.join(OUT_DIR, 'manifest.json');
  const man = applyUpstreamManifestScripts(JSON.parse(fs.readFileSync(manPath, 'utf8')), syncInfo);
  fs.writeFileSync(manPath, JSON.stringify(man, null, 2) + '\n', 'utf8');
  fs.writeFileSync(
    path.join(OUT_DIR, LOCAL_UPDATE_CONFIG_FILE),
    JSON.stringify(channelConfig, null, 2) + '\n',
    'utf8',
  );

  const errors = [];
  if (man.manifest_version !== 3) errors.push('manifest_version must be 3');
  if (man.version !== pkg.version) errors.push('version mismatch: ' + man.version + ' vs ' + pkg.version);
  if (!man.background || !man.background.service_worker) errors.push('missing MV3 background service_worker');
  if (!fs.existsSync(path.join(OUT_DIR, man.background?.service_worker || '__missing__'))) errors.push('missing service worker file');
  for (const cs of man.content_scripts || []) {
    for (const js of cs.js || []) {
      if (!fs.existsSync(path.join(OUT_DIR, js))) errors.push('missing content script file: ' + js);
    }
  }
  if (errors.length) throw new Error('Local package check failed:\n' + errors.join('\n'));

  const zInfo = createZip(OUT_DIR, ZIP_PATH);
  const versionZip = path.join(LOCAL_ROOT, `steamplus-${pkg.version}-local.zip`);
  fs.copyFileSync(ZIP_PATH, versionZip);
  const sha256 = crypto.createHash('sha256').update(fs.readFileSync(ZIP_PATH)).digest('hex');

  const info = {
    version: pkg.version,
    channel: 'steamplus-local',
    outDir: OUT_DIR,
    channelConfig,
    chains: syncInfo.chains,
    sharedChains: syncInfo.sharedChains,
    asset: { name: LOCAL_ASSET_NAME, path: ZIP_PATH, bytes: zInfo.zipBytes, files: zInfo.files, sha256 },
    builtAt: new Date().toISOString(),
  };
  fs.writeFileSync(path.join(LOCAL_ROOT, 'local-pack.info.json'), JSON.stringify(info, null, 2) + '\n', 'utf8');
  console.log(`[local-pack] steamplus-${pkg.version}-local · ${zInfo.files} files · ${(zInfo.zipBytes / 1048576).toFixed(2)} MB · sha256=${sha256.slice(0, 16)}…`);
  console.log(`[local-pack] unpacked dir: ${OUT_DIR}`);
  console.log(`[local-pack] update asset: ${ZIP_PATH}`);
  return info;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) buildLocalPack();
