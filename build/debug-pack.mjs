// Full debug package builder combining WXT chrome-mv3 build output with upstream userscript chains.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { syncUpstream } from './sync-upstream.mjs';
import { createZip } from './zip-pack.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const OUT_NAME = `steamplus-crx-${pkg.version}-debug`;
const OUT = path.join(ROOT, 'dist', OUT_NAME);
const ZIP_PATH = path.join(ROOT, 'dist', `${OUT_NAME}.zip`);
const WXT_OUT = path.join(ROOT, 'apps', 'extension', '.output', 'chrome-mv3');

export function applyUpstreamManifestScripts(man, syncInfo) {
  const hostPatternOfLocal = (pattern) => {
    const m = /^(\*|https?):\/\/([^/]+)(\/.*)?$/.exec(String(pattern || ''));
    return m ? `${m[1]}://${m[2]}/*` : null;
  };
  const hostPatterns = (syncInfo.chainMatches || []).map(hostPatternOfLocal).filter(Boolean);
  const uniq = (arr) => [...new Set(arr)];
  const primeMatches = uniq([
    'https://store.steampowered.com/*',
    'https://steamcommunity.com/*',
    'https://steamdb.info/*',
    'https://www.nexusmods.com/*',
    'https://nexusmods.com/*',
    'https://keylol.com/*',
    'https://steamdb.keylol.com/*',
    ...hostPatterns,
  ]);
  const existingCs = Array.isArray(man.content_scripts) ? man.content_scripts : [];
  man.content_scripts = [
    {
      matches: primeMatches,
      js: ['gm-prime.js'],
      run_at: 'document_start',
      all_frames: false,
    },
    {
      matches: ['https://steamloopback.host/*'],
      js: ['scripts-meta.js', 'steamloopback.js'],
      run_at: 'document_start',
      all_frames: true,
      match_about_blank: true,
    },
    ...existingCs,
  ];
  return man;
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

export function ensureWxtBuild() {
  const r = spawnSync('bun', ['run', '--cwd', 'apps/extension', 'build'], {
    cwd: ROOT,
    stdio: 'inherit',
  });
  if (r.status !== 0) {
    throw new Error(`WXT build failed with exit code ${r.status}`);
  }
  return WXT_OUT;
}

export function buildDebugPack({ skipWxtBuild = false } = {}) {
  if (!skipWxtBuild || !fs.existsSync(path.join(WXT_OUT, 'manifest.json'))) {
    ensureWxtBuild();
  }

  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  // 1. Copy WXT chrome-mv3 build output as the extension shell
  copyDir(WXT_OUT, OUT);

  // 2. Sync upstream userscript chains and shared resources into OUT
  const syncInfo = syncUpstream(OUT);

  // 3. Extend WXT manifest.json with upstream gm-prime and steamloopback document_start scripts
  const manPath = path.join(OUT, 'manifest.json');
  const man = applyUpstreamManifestScripts(JSON.parse(fs.readFileSync(manPath, 'utf8')), syncInfo);
  fs.writeFileSync(manPath, JSON.stringify(man, null, 2) + '\n', 'utf8');

  // 4. Create ZIP archive
  const zipInfo = createZip(OUT, ZIP_PATH);
  const bootFile = path.join(OUT, 'content-scripts', 'boot.js');
  const bootBytes = fs.existsSync(bootFile) ? fs.statSync(bootFile).size : 0;

  const info = {
    out: OUT,
    zip: ZIP_PATH,
    name: OUT_NAME,
    version: pkg.version,
    bundleKB: Math.round(bootBytes / 1024),
    upstream: syncInfo,
    zipFiles: zipInfo.files,
    zipMB: +(zipInfo.zipBytes / 1024 / 1024).toFixed(2),
  };
  fs.writeFileSync(path.join(ROOT, 'dist', 'debug-pack.info.json'), JSON.stringify(info, null, 2) + '\n', 'utf8');
  console.log(`[debug-pack] ${OUT_NAME} · boot ${info.bundleKB} KB · chains ${syncInfo.chains}+${syncInfo.sharedChains} · zip ${info.zipMB} MB (${zipInfo.files} files)`);
  console.log(`[debug-pack] load unpacked dir: ${OUT}`);
  console.log(`[debug-pack] zip: ${ZIP_PATH}`);
  return info;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) buildDebugPack();
