import { test } from 'bun:test';
import assert from 'node:assert/strict';
import {
  checkUpdate,
  compareVersions,
  createLocalUpdateController,
  DEFAULT_LOCAL_FEED,
  LOCAL_CHANNEL_ID,
} from '../apps/extension/src/background/update.ts';

test('source contains no hardcoded default feed address', () => {
  assert.equal(DEFAULT_LOCAL_FEED, '');
});

const cfg = {
  channel: LOCAL_CHANNEL_ID,
  feed: 'https://updates.example.com/steamplus/latest.json',
  download: 'https://updates.example.com/steamplus/download/SteamPlus-local.zip',
};

function memoryStorage(seed = null) {
  let value = seed;
  return {
    async load() { return value; },
    async save(v) { value = v; },
  };
}

test('compareVersions handles numeric segments and leading v', () => {
  assert.equal(compareVersions('3.10.0', '3.2.0'), 1);
  assert.equal(compareVersions('v3.2.0', '3.2.0'), 0);
  assert.equal(compareVersions('3.2', '3.2.1'), -1);
});

test('checkUpdate resolves asset URLs and credentials omit', async () => {
  let seenInit = null;
  const r = await checkUpdate({
    current: '3.2.0',
    feed: cfg.feed,
    fetchImpl: async (url, init) => {
      seenInit = init;
      assert.equal(url, cfg.feed);
      return {
        ok: true,
        status: 200,
        json: async () => ({
          version: '3.3.0',
          notes: 'hello',
          assets: { 'SteamPlus-local.zip': { url: '/steamplus/download/SteamPlus-local.zip' } },
        }),
      };
    },
  });
  assert.equal(seenInit.credentials, 'omit');
  assert.equal(r.hasUpdate, true);
  assert.equal(r.url, 'https://updates.example.com/steamplus/download/SteamPlus-local.zip?v=3.3.0');
});

test('controller stays disabled without local-update.json and never fetches', async () => {
  let calls = 0;
  const ctl = createLocalUpdateController({
    config: null,
    storage: memoryStorage(),
    fetchImpl: async () => { calls += 1; return { ok: true }; },
  });
  assert.equal(ctl.supported, false);
  assert.equal((await ctl.check(true)).status, 'disabled');
  assert.equal(calls, 0);
});

test('controller throttles auto checks, notifies once per version, keeps info on errors', async () => {
  let calls = 0;
  let fail = false;
  const notifications = [];
  let t = 1000000;
  const ctl = createLocalUpdateController({
    config: cfg,
    current: '3.2.0',
    storage: memoryStorage(),
    now: () => t,
    fetchImpl: async () => {
      calls += 1;
      if (fail) throw new Error('offline');
      return { ok: true, status: 200, json: async () => ({ version: '3.3.0', notes: 'n1' }) };
    },
    notify: (s) => notifications.push(s.latest),
  });

  const first = await ctl.check(false);
  assert.equal(first.status, 'update');
  assert.equal(calls, 1);
  assert.deepEqual(notifications, ['3.3.0']);

  t += 60000;
  const cached = await ctl.check(false);
  assert.equal(cached.status, 'update');
  assert.equal(calls, 1, 'second non-forced check inside 6h window must not hit network');

  t += 7 * 60 * 60 * 1000;
  const forcedAgain = await ctl.check(false);
  assert.equal(forcedAgain.status, 'update');
  assert.equal(calls, 2);
  assert.deepEqual(notifications, ['3.3.0'], 'same remote version must not notify again');

  fail = true;
  const errored = await ctl.check(true);
  assert.equal(errored.status, 'error');
  assert.equal(errored.latest, '3.3.0', 'failed check preserves previously known update info');
});
