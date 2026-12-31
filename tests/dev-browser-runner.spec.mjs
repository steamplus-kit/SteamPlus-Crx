import { describe, expect, test } from 'bun:test';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import {
  buildLaunchArgs,
  createDevBrowserRunner,
  findBrowserBinary,
  resolveStartUrls,
  shouldFallbackToFlag,
} from '../build/dev-browser-runner.mjs';

function createLogger() {
  const logs = [];
  const rec = (level) => (...args) => logs.push({ level, text: args.join(' ') });
  return {
    logs,
    info: rec('info'),
    warn: rec('warn'),
    error: rec('error'),
    success: rec('success'),
    debug: rec('debug'),
  };
}

function createFakeChild() {
  const child = new EventEmitter();
  child.exitCode = null;
  child.kills = [];
  child.kill = (sig = 'SIGTERM') => {
    child.kills.push(sig);
    if (child.exitCode === null) {
      child.exitCode = 0;
      queueMicrotask(() => child.emit('exit', 0, sig));
    }
    return true;
  };
  return child;
}

function createFakeWebSocketClass(handler) {
  const sent = [];
  class FakeWebSocket extends EventTarget {
    constructor(url) {
      super();
      this.url = url;
      this.closed = false;
      queueMicrotask(() => this.dispatchEvent(new Event('open')));
    }
    send(raw) {
      const msg = JSON.parse(raw);
      sent.push(msg);
      Promise.resolve(handler(msg, this)).then(
        (result) => {
          if (this.closed) return;
          const ev = new MessageEvent('message', {
            data: JSON.stringify({ id: msg.id, result }),
          });
          this.dispatchEvent(ev);
        },
        (err) => {
          if (this.closed) return;
          const ev = new MessageEvent('message', {
            data: JSON.stringify({
              id: msg.id,
              error: { code: err.code || -32000, message: err.message || String(err) },
            }),
          });
          this.dispatchEvent(ev);
        },
      );
    }
    close() {
      if (this.closed) return;
      this.closed = true;
      this.dispatchEvent(new Event('close'));
    }
  }
  FakeWebSocket.sent = sent;
  return FakeWebSocket;
}

describe('dev-browser-runner helpers', () => {
  test('findBrowserBinary prioritizes webExt binaries, then env, then platform paths', () => {
    const existing = new Set([
      '/custom/chrome',
      '/env/chrome',
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    ]);
    const existsSync = (p) => existing.has(p);

    expect(
      findBrowserBinary({
        browser: 'chrome',
        binaries: { chrome: '/custom/chrome' },
        env: { CHROME_PATH: '/env/chrome' },
        platform: 'darwin',
        existsSync,
      }),
    ).toBe('/custom/chrome');

    expect(
      findBrowserBinary({
        browser: 'chrome',
        env: { CHROME_PATH: '/env/chrome' },
        platform: 'darwin',
        existsSync,
      }),
    ).toBe('/env/chrome');

    expect(
      findBrowserBinary({
        browser: 'edge',
        env: {},
        platform: 'darwin',
        existsSync,
      }),
    ).toBe('/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge');

    expect(
      findBrowserBinary({
        browser: 'firefox',
        env: {},
        platform: 'darwin',
        existsSync,
      }),
    ).toBeNull();
  });

  test('findBrowserBinary resolves Linux PATH and Windows Program Files', () => {
    expect(
      findBrowserBinary({
        browser: 'chrome',
        env: { PATH: '/opt/bin:/usr/bin' },
        platform: 'linux',
        existsSync: (p) => p === '/opt/bin/google-chrome',
      }),
    ).toBe('/opt/bin/google-chrome');

    expect(
      findBrowserBinary({
        browser: 'edge',
        env: {
          PROGRAMFILES: 'C:\\Program Files',
          'PROGRAMFILES(X86)': 'C:\\Program Files (x86)',
        },
        platform: 'win32',
        existsSync: (p) => p === 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
      }),
    ).toBe('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe');
  });

  test('buildLaunchArgs distinguishes cdp and flag modes', () => {
    const cdpArgs = buildLaunchArgs({
      port: 9222,
      profileDir: '/tmp/prof',
      outDir: '/repo/.output/chrome-mv3-dev',
      mode: 'cdp',
      openDevtools: true,
      extraArgs: ['--lang=zh-CN'],
      startUrls: ['https://store.steampowered.com/'],
    });
    expect(cdpArgs).toContain('--remote-debugging-port=9222');
    expect(cdpArgs).toContain('--user-data-dir=/tmp/prof');
    expect(cdpArgs).toContain('--enable-unsafe-extension-debugging');
    expect(cdpArgs).toContain('--auto-open-devtools-for-tabs');
    expect(cdpArgs).toContain('--lang=zh-CN');
    expect(cdpArgs.at(-1)).toBe('about:blank');

    const flagArgs = buildLaunchArgs({
      port: 9223,
      profileDir: '/tmp/prof2',
      outDir: '/repo/.output/chrome-mv3-dev',
      mode: 'flag',
      startUrls: ['https://store.steampowered.com/'],
    });
    expect(flagArgs).toContain('--load-extension=/repo/.output/chrome-mv3-dev');
    expect(flagArgs).not.toContain('--enable-unsafe-extension-debugging');
    expect(flagArgs.at(-1)).toBe('https://store.steampowered.com/');
  });

  test('shouldFallbackToFlag detects unsupported CDP method errors', () => {
    expect(shouldFallbackToFlag(new Error('{"code":-32601,"message":"\'Extensions.loadUnpacked\' wasn\'t found"}'))).toBe(true);
    expect(shouldFallbackToFlag(new Error('Timed out waiting for port'))).toBe(false);
  });

  test('resolveStartUrls reads SP_DEV_START_URL before webExt.startUrls', () => {
    expect(
      resolveStartUrls({ startUrls: ['https://steamcommunity.com/'] }, { SP_DEV_START_URL: 'https://store.steampowered.com/, https://steamdb.info/' }),
    ).toEqual(['https://store.steampowered.com/', 'https://steamdb.info/']);
    expect(resolveStartUrls({ startUrls: ['https://steamcommunity.com/'] }, {})).toEqual(['https://steamcommunity.com/']);
    expect(resolveStartUrls({}, {})).toEqual([]);
  });
});

describe('createDevBrowserRunner', () => {
  test('respects webExt.disabled and SP_DEV_NO_BROWSER', async () => {
    const logger = createLogger();
    let spawned = 0;
    const runner = createDevBrowserRunner(
      {
        browser: 'chrome',
        outDir: '/repo/apps/extension/.output/chrome-mv3-dev',
        logger,
        webExt: { config: { disabled: true } },
      },
      {
        spawn: () => {
          spawned++;
          return createFakeChild();
        },
        existsSync: () => true,
      },
    );

    expect(await runner.canOpen()).toBe(false);
    await runner.openBrowser();
    expect(spawned).toBe(0);
    expect(logger.logs.some((l) => l.level === 'info' && l.text.includes('unpacked extension manually'))).toBe(true);
  });

  test('loads extension via CDP, opens settings.html, and cleans up on closeBrowser', async () => {
    const logger = createLogger();
    const spawns = [];
    const FakeWS = createFakeWebSocketClass((msg) => {
      if (msg.method === 'Extensions.loadUnpacked') return { id: 'abcdef123456' };
      if (msg.method === 'Target.getTargets') {
        return {
          targetInfos: [
            { targetId: 't-page', type: 'page', url: 'about:blank' },
            { targetId: 't-sw', type: 'service_worker', url: 'chrome-extension://abcdef123456/background.js' },
          ],
        };
      }
      if (msg.method === 'Target.attachToTarget') return { sessionId: 'sess-1' };
      return {};
    });

    const runner = createDevBrowserRunner(
      {
        browser: 'chrome',
        outDir: '/repo/apps/extension/.output/chrome-mv3-dev',
        logger,
        webExt: { config: {} },
      },
      {
        spawn: (bin, args) => {
          const child = createFakeChild();
          spawns.push({ bin, args, child });
          return child;
        },
        fetch: async () => ({
          ok: true,
          json: async () => ({ webSocketDebuggerUrl: 'ws://127.0.0.1:9999/devtools/browser/1' }),
        }),
        WebSocket: FakeWS,
        env: { CHROME_PATH: '/fake/chrome' },
        existsSync: (p) => p === '/fake/chrome',
      },
    );

    expect(await runner.canOpen()).toBe(true);
    await runner.openBrowser();

    expect(spawns).toHaveLength(1);
    expect(spawns[0].bin).toBe('/fake/chrome');
    expect(spawns[0].args).toContain('--enable-unsafe-extension-debugging');
    const profileArg = spawns[0].args.find((a) => a.startsWith('--user-data-dir='));
    const profileDir = profileArg.slice('--user-data-dir='.length);
    expect(fs.existsSync(profileDir)).toBe(true);

    expect(FakeWS.sent.some((m) => m.method === 'Extensions.loadUnpacked')).toBe(true);
    const nav = FakeWS.sent.find((m) => m.method === 'Page.navigate');
    expect(nav.params.url).toBe('chrome-extension://abcdef123456/settings.html');
    expect(logger.logs.some((l) => l.level === 'success' && l.text.includes('abcdef123456'))).toBe(true);

    await runner.closeBrowser();
    expect(spawns[0].child.kills).toContain('SIGTERM');
    expect(fs.existsSync(profileDir)).toBe(false);
  });

  test('falls back to --load-extension when Extensions.loadUnpacked is unsupported', async () => {
    const logger = createLogger();
    const spawns = [];
    let wsAttempt = 0;
    const FakeWS = createFakeWebSocketClass((msg) => {
      if (msg.method === 'Extensions.loadUnpacked') {
        const err = new Error("'Extensions.loadUnpacked' wasn't found");
        err.code = -32601;
        throw err;
      }
      if (msg.method === 'Target.getTargets') {
        return {
          targetInfos: [
            { targetId: 't-page', type: 'page', url: 'about:blank' },
            { targetId: 't-sw', type: 'service_worker', url: 'chrome-extension://fallbackid999/background.js' },
          ],
        };
      }
      if (msg.method === 'Target.attachToTarget') return { sessionId: 'sess-2' };
      return {};
    });

    const runner = createDevBrowserRunner(
      {
        browser: 'edge',
        outDir: '/repo/apps/extension/.output/chrome-mv3-dev',
        logger,
        webExt: { config: {} },
      },
      {
        spawn: (bin, args) => {
          const child = createFakeChild();
          spawns.push({ bin, args, child });
          return child;
        },
        fetch: async () => ({
          ok: true,
          json: async () => ({ webSocketDebuggerUrl: `ws://127.0.0.1:9999/devtools/browser/${++wsAttempt}` }),
        }),
        WebSocket: FakeWS,
        env: { EDGE_PATH: '/fake/msedge' },
        existsSync: (p) => p === '/fake/msedge',
      },
    );

    await runner.openBrowser();
    expect(spawns).toHaveLength(2);
    expect(spawns[0].args).toContain('--enable-unsafe-extension-debugging');
    expect(spawns[0].child.kills).toContain('SIGTERM');
    expect(spawns[1].args).toContain('--load-extension=/repo/apps/extension/.output/chrome-mv3-dev');
    expect(logger.logs.some((l) => l.level === 'success' && l.text.includes('fallbackid999'))).toBe(true);

    await runner.closeBrowser();
  });
});
