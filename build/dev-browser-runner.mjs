// Custom WXT ExtensionRunner that launches a local Chromium browser (Chrome / Edge)
// and loads the unpacked dev build via CDP Extensions.loadUnpacked (required on Chrome 137+),
// falling back to --load-extension on older Chromium/Edge builds.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';

const CHROMIUM_BROWSERS = new Set([
  'chrome',
  'chromium',
  'chrome-canary',
  'edge',
  'msedge',
  'brave',
  'arc',
]);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function normalizeBrowser(browser) {
  return String(browser || 'chrome').trim().toLowerCase();
}

function getPlatformCandidates(browser, platform, env) {
  const b = normalizeBrowser(browser);
  const pf = env.PROGRAMFILES || 'C:\\Program Files';
  const pf86 = env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)';
  const localAppData = env.LOCALAPPDATA || '';

  if (platform === 'darwin') {
    const mac = {
      chrome: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      canary: '/Applications/Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary',
      chromium: '/Applications/Chromium.app/Contents/MacOS/Chromium',
      edge: '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      brave: '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
      arc: '/Applications/Arc.app/Contents/MacOS/Arc',
    };
    if (b === 'edge' || b === 'msedge') return [mac.edge];
    if (b === 'brave') return [mac.brave, mac.chrome];
    if (b === 'chromium') return [mac.chromium, mac.chrome];
    if (b === 'chrome-canary') return [mac.canary, mac.chrome];
    if (b === 'arc') return [mac.arc, mac.chrome];
    return [mac.chrome, mac.canary, mac.chromium, mac.edge, mac.brave];
  }

  if (platform === 'win32') {
    const joinWin = (...parts) => parts.filter(Boolean).join('\\');
    const chrome = [
      joinWin(pf, 'Google\\Chrome\\Application\\chrome.exe'),
      joinWin(pf86, 'Google\\Chrome\\Application\\chrome.exe'),
      localAppData ? joinWin(localAppData, 'Google\\Chrome\\Application\\chrome.exe') : null,
    ].filter(Boolean);
    const edge = [
      joinWin(pf86, 'Microsoft\\Edge\\Application\\msedge.exe'),
      joinWin(pf, 'Microsoft\\Edge\\Application\\msedge.exe'),
      localAppData ? joinWin(localAppData, 'Microsoft\\Edge\\Application\\msedge.exe') : null,
    ].filter(Boolean);
    const brave = [
      joinWin(pf, 'BraveSoftware\\Brave-Browser\\Application\\brave.exe'),
      joinWin(pf86, 'BraveSoftware\\Brave-Browser\\Application\\brave.exe'),
      localAppData ? joinWin(localAppData, 'BraveSoftware\\Brave-Browser\\Application\\brave.exe') : null,
    ].filter(Boolean);
    if (b === 'edge' || b === 'msedge') return edge;
    if (b === 'brave') return [...brave, ...chrome];
    return [...chrome, ...edge, ...brave];
  }

  // Linux / POSIX
  const names =
    b === 'edge' || b === 'msedge'
      ? ['microsoft-edge', 'microsoft-edge-stable', 'microsoft-edge-beta', 'microsoft-edge-dev']
      : b === 'brave'
        ? ['brave-browser', 'brave', 'google-chrome', 'chromium']
        : b === 'chromium'
          ? ['chromium', 'chromium-browser', 'google-chrome', 'google-chrome-stable']
          : ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge', 'brave-browser'];

  // POSIX semantics for this branch, so a simulated Linux host resolves the same way on every machine
  const posix = path.posix;
  const pathDirs = (env.PATH || '')
    .split(posix.delimiter)
    .map((d) => d.trim())
    .filter(Boolean);
  const stdDirs = ['/usr/bin', '/usr/local/bin', '/snap/bin'];
  const dirs = [...new Set([...pathDirs, ...stdDirs])];
  const out = [];
  for (const name of names) {
    for (const dir of dirs) out.push(posix.join(dir, name));
  }
  return out;
}

export function findBrowserBinary({
  browser = 'chrome',
  binaries = {},
  env = process.env,
  platform = process.platform,
  existsSync = fs.existsSync,
} = {}) {
  const b = normalizeBrowser(browser);
  const isEdge = b === 'edge' || b === 'msedge';
  const explicit = [
    binaries?.[browser],
    binaries?.[b],
    isEdge ? env.EDGE_PATH : null,
    env.CHROME_PATH,
  ].filter(Boolean);

  for (const candidate of explicit) {
    if (existsSync(candidate)) return candidate;
  }

  if (!CHROMIUM_BROWSERS.has(b)) return null;

  for (const candidate of getPlatformCandidates(b, platform, env)) {
    if (existsSync(candidate)) return candidate;
  }
  return null;
}

export function buildLaunchArgs({
  port,
  profileDir,
  outDir,
  mode = 'cdp',
  openDevtools = false,
  extraArgs = [],
  startUrls = [],
}) {
  const args = [
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profileDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--unsafely-disable-devtools-self-xss-warnings',
  ];
  if (mode === 'cdp') {
    args.push('--enable-unsafe-extension-debugging');
  } else if (mode === 'flag') {
    args.push(`--load-extension=${outDir}`);
  }
  if (openDevtools) {
    args.push('--auto-open-devtools-for-tabs');
  }
  for (const arg of extraArgs || []) {
    if (arg) args.push(arg);
  }
  if (mode === 'flag' && startUrls && startUrls.length > 0) {
    args.push(...startUrls);
  } else {
    args.push('about:blank');
  }
  return args;
}

export function shouldFallbackToFlag(err) {
  const msg = String(err && err.message ? err.message : err || '');
  return /Extensions\.loadUnpacked|wasn't found|-32601|not supported|not enabled/i.test(msg);
}

export function resolveStartUrls(webExtConfig, env = process.env) {
  const fromEnv = (env.SP_DEV_START_URL || '')
    .split(',')
    .map((u) => u.trim())
    .filter(Boolean);
  if (fromEnv.length) return fromEnv;
  const raw = webExtConfig?.startUrls;
  if (!raw) return [];
  return (Array.isArray(raw) ? raw : [raw]).map((u) => String(u).trim()).filter(Boolean);
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      const port = typeof addr === 'object' && addr ? addr.port : 0;
      srv.close(() => resolve(port));
    });
  });
}

async function waitForCdpVersion(port, child, fetchFn = fetch, timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (child && child.exitCode !== null) {
      throw new Error(`Browser exited before DevTools port ${port} became ready (code ${child.exitCode})`);
    }
    try {
      const res = await fetchFn(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) {
        const data = await res.json();
        if (data && data.webSocketDebuggerUrl) return data;
      }
    } catch {
      // Browser still starting up
    }
    await sleep(150);
  }
  throw new Error(`Timed out waiting for browser DevTools port ${port}`);
}

async function connectCdp(wsUrl, WebSocketCtor = WebSocket) {
  const ws = new WebSocketCtor(wsUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', (ev) => reject(new Error(ev?.message || 'CDP WebSocket connection failed')), { once: true });
  });
  let seq = 0;
  const pending = new Map();
  ws.addEventListener('message', (ev) => {
    let msg;
    try {
      msg = JSON.parse(typeof ev.data === 'string' ? ev.data : String(ev.data));
    } catch {
      return;
    }
    if (!msg.id || !pending.has(msg.id)) return;
    const entry = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) entry.reject(new Error(JSON.stringify(msg.error)));
    else entry.resolve(msg.result);
  });
  ws.addEventListener('close', () => {
    for (const [, entry] of pending) entry.reject(new Error('CDP WebSocket closed'));
    pending.clear();
  });

  const send = (method, params = {}, sessionId) =>
    new Promise((resolve, reject) => {
      const id = ++seq;
      pending.set(id, { resolve, reject });
      const payload = sessionId ? { id, method, params, sessionId } : { id, method, params };
      ws.send(JSON.stringify(payload));
    });

  return {
    send,
    close() {
      try {
        ws.close();
      } catch {
        // ignore
      }
    },
  };
}

async function openInitialTabs(cdp, extId, startUrls) {
  const urls = startUrls.length ? startUrls : (extId ? [`chrome-extension://${extId}/settings.html`] : []);
  if (!urls.length) return;

  try {
    const { targetInfos } = await cdp.send('Target.getTargets');
    const blankPage = (targetInfos || []).find(
      (t) => t.type === 'page' && (t.url === 'about:blank' || t.url === 'chrome://newtab/'),
    );
    const [firstUrl, ...restUrls] = urls;
    if (blankPage && firstUrl) {
      const { sessionId } = await cdp.send('Target.attachToTarget', {
        targetId: blankPage.targetId,
        flatten: true,
      });
      await cdp.send('Page.navigate', { url: firstUrl }, sessionId);
      await cdp.send('Target.activateTarget', { targetId: blankPage.targetId }).catch(() => {});
    } else if (firstUrl) {
      await cdp.send('Target.createTarget', { url: firstUrl });
    }
    for (const url of restUrls) {
      await cdp.send('Target.createTarget', { url });
    }
  } catch {
    // Non-fatal: browser is already open with the extension loaded.
  }
}

async function waitForExtensionIdFromTargets(cdp, timeoutMs = 8000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const { targetInfos } = await cdp.send('Target.getTargets');
      const sw = (targetInfos || []).find(
        (t) =>
          (t.url || '').startsWith('chrome-extension://') &&
          (t.type === 'service_worker' || t.type === 'background_page'),
      );
      if (sw) return new URL(sw.url).host;
    } catch {
      // retry
    }
    await sleep(250);
  }
  return null;
}

function formatDuration(ms) {
  return ms >= 1000 ? `${(ms / 1000).toFixed(2)} s` : `${ms} ms`;
}

export function createDevBrowserRunner(initialConfig, deps = {}) {
  let config = initialConfig;
  let activeChild = null;
  let activeTempProfile = null;
  let cleanupRegistered = false;

  const spawnFn = deps.spawn || spawn;
  const fetchFn = deps.fetch || fetch;
  const WebSocketCtor = deps.WebSocket || WebSocket;
  const env = deps.env || process.env;
  const platform = deps.platform || process.platform;
  const existsSync = deps.existsSync || fs.existsSync;

  function manualLoadMessage() {
    return `Load "${path.relative(process.cwd(), config.outDir)}" as an unpacked extension manually`;
  }

  function removeDirBestEffort(dir) {
    if (!dir) return;
    try {
      fs.rmSync(dir, { recursive: true, force: true });
    } catch {
      // Windows / macOS may briefly hold profile files after browser exit
    }
  }

  function killActiveSync() {
    const child = activeChild;
    const tempDir = activeTempProfile;
    activeChild = null;
    activeTempProfile = null;
    if (child && child.exitCode === null) {
      try {
        child.kill('SIGTERM');
      } catch {
        // ignore
      }
    }
    removeDirBestEffort(tempDir);
  }

  function ensureProcessCleanup() {
    if (cleanupRegistered) return;
    cleanupRegistered = true;
    const onSignal = (sig) => {
      killActiveSync();
      process.off(sig, onSignal);
      try {
        process.kill(process.pid, sig);
      } catch {
        process.exit(0);
      }
    };
    process.on('SIGINT', onSignal);
    process.on('SIGTERM', onSignal);
    process.once('exit', killActiveSync);
  }

  async function closeBrowser() {
    const child = activeChild;
    const tempDir = activeTempProfile;
    activeChild = null;
    activeTempProfile = null;

    if (child && child.exitCode === null) {
      await new Promise((resolve) => {
        const timer = setTimeout(() => {
          try {
            child.kill('SIGKILL');
          } catch {
            // ignore
          }
          resolve();
        }, 2000);
        child.once('exit', () => {
          clearTimeout(timer);
          resolve();
        });
        try {
          child.kill('SIGTERM');
        } catch {
          clearTimeout(timer);
          resolve();
        }
      });
    }
    removeDirBestEffort(tempDir);
  }

  function resolveBinary() {
    return findBrowserBinary({
      browser: config.browser,
      binaries: config.webExt?.config?.binaries,
      env,
      platform,
      existsSync,
    });
  }

  async function launchAndLoad(binary, mode, startUrls) {
    const webExt = config.webExt?.config || {};
    const customProfile = webExt.chromiumProfile || env.SP_DEV_PROFILE;
    const profileDir = customProfile
      ? (fs.mkdirSync(customProfile, { recursive: true }), customProfile)
      : fs.mkdtempSync(path.join(os.tmpdir(), 'steamplus-wxt-dev-'));
    const isTemp = !customProfile;
    const port = webExt.chromiumPort || (await getFreePort());

    const args = buildLaunchArgs({
      port,
      profileDir,
      outDir: config.outDir,
      mode,
      openDevtools: Boolean(webExt.openDevtools),
      extraArgs: webExt.chromiumArgs || [],
      startUrls,
    });

    const child = spawnFn(binary, args, { stdio: 'ignore' });
    activeChild = child;
    activeTempProfile = isTemp ? profileDir : null;
    ensureProcessCleanup();

    child.once('exit', () => {
      if (activeChild === child) activeChild = null;
      if (isTemp && activeTempProfile === profileDir) {
        activeTempProfile = null;
        removeDirBestEffort(profileDir);
      }
    });

    const ver = await waitForCdpVersion(port, child, fetchFn);
    const cdp = await connectCdp(ver.webSocketDebuggerUrl, WebSocketCtor);
    try {
      let extId = null;
      if (mode === 'cdp') {
        const res = await cdp.send('Extensions.loadUnpacked', { path: config.outDir });
        extId = res?.id || null;
        // Give the service worker a brief moment to register before navigating start URLs.
        await waitForExtensionIdFromTargets(cdp, 2500);
        await openInitialTabs(cdp, extId, startUrls);
      } else {
        extId = await waitForExtensionIdFromTargets(cdp, 8000);
        if (!startUrls.length && extId) {
          await openInitialTabs(cdp, extId, []);
        }
      }
      return { extId, mode };
    } finally {
      cdp.close();
    }
  }

  return {
    setConfig(nextConfig) {
      config = nextConfig;
    },
    async canOpen() {
      if (config.webExt?.config?.disabled || env.SP_DEV_NO_BROWSER === '1') return false;
      return Boolean(resolveBinary());
    },
    async openBrowser() {
      if (config.webExt?.config?.disabled || env.SP_DEV_NO_BROWSER === '1') {
        config.logger.info(manualLoadMessage());
        return;
      }

      const browser = normalizeBrowser(config.browser);
      if (!CHROMIUM_BROWSERS.has(browser)) {
        config.logger.warn(
          `Automatic browser launch is only supported for Chromium-based browsers (got "${config.browser}"). ${manualLoadMessage()}`,
        );
        return;
      }

      const binary = resolveBinary();
      if (!binary) {
        config.logger.warn(
          `Could not find a browser executable for "${config.browser}". Set CHROME_PATH to specify one. ${manualLoadMessage()}`,
        );
        return;
      }

      await closeBrowser();

      const startTime = Date.now();
      const startUrls = resolveStartUrls(config.webExt?.config, env);

      try {
        let result;
        try {
          result = await launchAndLoad(binary, 'cdp', startUrls);
        } catch (err) {
          if (!shouldFallbackToFlag(err)) throw err;
          config.logger.debug('CDP Extensions.loadUnpacked unavailable, falling back to --load-extension:', err.message);
          await closeBrowser();
          result = await launchAndLoad(binary, 'flag', startUrls);
        }
        const duration = formatDuration(Date.now() - startTime);
        const suffix = result.extId ? ` (extension ${result.extId})` : '';
        config.logger.success(`Opened ${config.browser}${suffix} in ${duration}`);
      } catch (err) {
        await closeBrowser();
        config.logger.warn(
          `Failed to open ${config.browser} automatically: ${err && err.message ? err.message : err}. ${manualLoadMessage()}`,
        );
      }
    },
    closeBrowser,
  };
}
