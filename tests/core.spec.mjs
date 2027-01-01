// S1 内核单测：bus / i18n / pages / storage(migrate) / flags / gate / lazy / hudModel / register-plan / engine / relay
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  REGISTRY as registry,
  createBus, TOPICS,
  createDiag,
  createI18n, resolveLang, interpolate, coverage,
  createPages,
  defaultState, normalizeState, migrateLegacy, createStore, memoryAdapter, resolveLegacyKey, LEGACY_VERSION,
  createFlags,
  createGate,
  planPage, createLazy,
  hudModel,
  planRegistrations, planForUrl, modulesForPage,
  createEngine,
  MSG, MIRROR_KEY,
} from '../packages/core/src/index.ts';
import { createRelay } from '../apps/extension/src/background/relay.ts';
import { buildPlan } from '../apps/extension/src/background/register.ts';
import { checkUpdate } from '../apps/extension/src/background/update.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const zh = JSON.parse(fs.readFileSync(path.join(ROOT, 'packages/core/i18n/zh-CN.json'), 'utf8'));
const en = JSON.parse(fs.readFileSync(path.join(ROOT, 'packages/core/i18n/en-US.json'), 'utf8'));
const t = (k, v) => createI18n({ locales: { 'zh-CN': zh, 'en-US': en } }).t(k, v);
const mkFlags = (over = {}, bus = null) => {
  const state = normalizeState({ ...defaultState(registry, 1), ...over }, registry);
  return createFlags({ registry, state, bus, persist: null, mirror: null, now: () => 100 });
};

test('bus: on/emit/off/clear(ns)/error isolation/topics frozen', () => {
  const diag = createDiag({ clock: () => 5 });
  const bus = createBus({ onError: (e) => diag.error(e.message) });
  const seen = [];
  const off = bus.on('t', (p) => seen.push('a' + p));
  bus.on('t', () => { throw new Error('boom'); });
  bus.on('t', (p) => seen.push('b' + p), 'mod');
  assert.equal(bus.emit('t', 1), 2, '成功执行 2 个，抛错的 1 个被隔离');
  assert.deepEqual(seen, ['a1', 'b1']);
  assert.equal(diag.size, 1);
  off();
  bus.clear('mod');
  assert.equal(bus.listenerCount('t'), 1);
  assert.ok(Object.isFrozen(TOPICS));
  assert.equal(typeof bus.on(TOPICS.FLAGS_CHANGED, () => {}), 'function');
});

test('i18n: interpolation, fallback, missing key, resolveLang', () => {
  assert.equal(interpolate('已加载 {n} 项 {x}', { n: 3 }), '已加载 3 项 {x}');
  const missing = [];
  const i = createI18n({ locales: { 'zh-CN': zh, 'en-US': en }, onMissing: (k) => missing.push(k) });
  assert.equal(i.t('ui.hud.loaded', { n: 4 }), '已加载 4');
  assert.match(i.t('feature.sglv.ptw.name'), /游戏数据/);
  assert.equal(i.t('no.such.key'), 'no.such.key');
  assert.deepEqual(missing, ['no.such.key']);
  assert.equal(i.t('no.such.key'), 'no.such.key');
  assert.deepEqual(missing, ['no.such.key'], 'missing 只记一次');
  assert.equal(resolveLang('auto', 'en-US', ['zh-CN', 'en-US']), 'en-US');
  assert.equal(resolveLang('auto', 'fr-FR', ['zh-CN', 'en-US']), 'zh-CN');
  assert.equal(resolveLang('en-GB', '', ['zh-CN', 'en-US']), 'en-US');
  assert.equal(resolveLang('auto', 'zh-TW', ['zh-CN']), 'zh-CN');
  const cov = coverage({ a: '1', b: '' }, ['a', 'b', 'c']);
  assert.deepEqual([cov.covered, cov.total], [1, 3]);
});

test('pages: URL match, prefixed extension page, domain', () => {
  const pages = createPages(registry);
  assert.equal(pages.match('https://store.steampowered.com/app/730/CSGO/').id, 'store.app');
  assert.equal(pages.match('https://store.steampowered.com/').id, 'store.home');
  assert.equal(pages.match('https://store.steampowered.com/wishlist/id/123/').id, 'store.wishlist');
  assert.equal(pages.match('https://store.steampowered.com/account/registerkey').id, 'store.registerkey');
  assert.equal(pages.match('https://steamcommunity.com/market/').id, 'market');
  assert.equal(pages.match('https://example.com/'), null);
  assert.equal(pages.domainOf('store.home'), 'store');
  const ext = pages.add({ id: 'gog:store', domain: 'tools', match: ['^https://www\\.gog\\.com/'], patterns: ['https://www.gog.com/*'] }, { pack: 'gog' });
  assert.equal(ext.builtin, false);
  assert.equal(pages.match('https://www.gog.com/games').id, 'gog:store');
  assert.throws(() => pages.add({ id: 'gog:store', domain: 'tools', match: ['x'] }), /duplicate/);
  assert.throws(() => pages.add({ id: 'noprefix', domain: 'tools', match: ['x'] }), /prefixed/);
});

test('storage: defaults / normalize / legacy migration / store load once', async () => {
  const fresh = defaultState(registry, 1);
  assert.equal(Object.keys(fresh.features).length, 113);
  assert.ok(fresh.features['sglv.ptw']);
  const norm = normalizeState({ features: { 'sglv.ptw': false, bogus: false }, ui: { collapsed: ['ai', 'ai', 3], lang: 'en-US' } }, registry);
  assert.equal(norm.features['sglv.ptw'], false);
  assert.equal('bogus' in norm.features, false);
  assert.deepEqual(norm.ui.collapsed, ['ai']);
  assert.equal(norm.ui.lang, 'en-US');
  assert.ok(norm.features['family.marks'], '缺失项按 registry.default 补齐');

  assert.deepEqual(resolveLegacyKey('license', registry).every((id) => id.startsWith('license.')), true);
  assert.deepEqual(resolveLegacyKey('library', registry).every((id) => id.startsWith('sglv.')), true);
  const legacy = { library: false, license: false, family: true, unknownkey: false };
  const m = migrateLegacy(legacy, registry, 7);
  assert.equal(m.state.features['sglv.ptw'], false);
  assert.equal(m.state.features['license.classify'], false);
  assert.equal(m.state.features['family.marks'], true);
  assert.equal(m.state.migratedFrom, LEGACY_VERSION);
  assert.deepEqual(m.unknown, ['unknownkey']);
  assert.ok(m.changed.length > 13);

  const adapter = memoryAdapter({ sf_script_state: { library: false } });
  const store = createStore({ adapter, registry, clock: () => 9 });
  const s1 = await store.load();
  assert.equal(s1.features['sglv.panel'], false);
  assert.equal(store.migrated.from, LEGACY_VERSION);
  assert.equal(adapter._data['sk.v2'].schema, 2);
  const store2 = createStore({ adapter, registry, clock: () => 9 });
  const s2 = await store2.load();
  assert.equal(s2.features['sglv.panel'], false);
  assert.equal(store2.migrated, null, '已迁移后不再重复迁移');
});

test('flags: set/toggle/batch events, module tri-state + lastOn, page all, options, ui', () => {
  const bus = createBus();
  const events = [];
  bus.on(TOPICS.FLAGS_CHANGED, (p) => events.push(['f', p.id || p.ids || p.ui]));
  bus.on(TOPICS.FEATURE_DISABLED, (p) => events.push(['off', p.id]));
  bus.on(TOPICS.FEATURE_ENABLED, (p) => events.push(['on', p.id]));
  const f = mkFlags({}, bus);
  assert.equal(f.isOn('sglv.ptw'), true);
  assert.equal(f.isOn('nope'), false);
  assert.equal(f.set('sglv.ptw', false), true);
  assert.equal(f.isOn('sglv.ptw'), false);
  assert.equal(f.set('sglv.ptw', false), false, '幂等');
  assert.deepEqual(events[0], ['f', 'sglv.ptw']);
  assert.deepEqual(events[1], ['off', 'sglv.ptw']);
  assert.equal(f.toggle('sglv.ptw'), true);

  assert.equal(f.moduleState('libview'), 'on');
  assert.equal(f.toggleModule('libview'), 'off');
  assert.equal(f.moduleState('libview'), 'off');
  assert.equal(f.state.lastOn.libview.length, 13, '关前快照');
  assert.equal(f.toggleModule('libview'), 'on');
  assert.equal(f.moduleState('libview'), 'on');

  // 部分状态：关一项 → partial；点总开关（partial → on）
  f.set('tagfilter.library', false);
  assert.equal(f.moduleState('tagfilter'), 'partial');
  assert.equal(f.toggleModule('tagfilter'), 'on');
  assert.equal(f.moduleState('tagfilter'), 'on');

  const before = events.length;
  const changed = f.setPage('store.home', false);
  assert.ok(changed.length > 0);
  assert.equal(events.length, before + changed.length + 1, '每项事件 + 1 条批量 flags:changed');
  assert.equal(f.pageFeatures('store.home').every((id) => !f.isOn(id)), true);
  f.setMany(['sglv.ptw', 'sglv.panel'], true);
  assert.equal(f.isOn('sglv.ptw'), true);

  assert.equal(f.opt('tagfilter.library', 'max', 5), 5);
  f.setOpt('tagfilter.library', 'max', 9);
  assert.equal(f.opt('tagfilter.library', 'max', 5), 9);
  assert.equal(f.setOpt('nope', 'k', 1), false);
  f.setUi({ lang: 'en-US' });
  assert.equal(f.getUi('lang'), 'en-US');

  // 镜像写
  let mirrored = null;
  const mf = createFlags({ registry, state: defaultState(registry, 1), mirror: { write: (k, v) => { mirrored = [k, v]; } }, bus: null });
  mf.set('sglv.ptw', false);
  assert.equal(mirrored[0], MIRROR_KEY);
  assert.equal(mirrored[1].features['sglv.ptw'], false);
});

test('gate: off → null+gated, on → run, ready/fail counts, timeout tick, enable/disable hooks', () => {
  const bus = createBus();
  const diag = createDiag({ clock: () => 1 });
  const flags = mkFlags({}, bus);
  let now = 1000;
  const gate = createGate({ registry, flags, bus, diag, clock: () => now, timeoutMs: 30000 });
  flags.set('tagfilter.library', false);
  assert.equal(gate.gate('tagfilter.library', () => 42), null);
  assert.equal(gate.gatedCount, 1);
  assert.equal(gate.gate('tagfilter.wishlist', () => 42), 42);
  assert.equal(gate.gate('tagfilter.wishlist', () => { throw new Error('bad'); }), null);
  assert.equal(gate.stateOf('tagfilter.wishlist'), 'error');
  assert.equal(diag.size, 1);

  let enabled = 0, disabled = 0;
  gate.define('sglv.ptw', { uiRoots: ['.sglv-x'], onEnable: () => { enabled += 1; }, onDisable: () => { disabled += 1; } });
  assert.equal(gate.ready('sglv.ptw'), true);
  assert.equal(gate.stateOf('sglv.ptw'), 'loaded');
  assert.deepEqual(gate.uiRoots(), ['.sglv-x']);
  flags.set('sglv.ptw', false);
  assert.equal(gate.stateOf('sglv.ptw'), 'off');
  assert.equal(disabled, 1);
  assert.equal(gate.ready('sglv.ptw'), false, '关闭时不允许 ready');
  flags.set('sglv.ptw', true);
  assert.equal(enabled, 1);
  assert.equal(gate.stateOf('sglv.ptw'), 'armed');

  // 超时：eager 开启但未 ready → 30s 后 timeout；lazy 项不参与 timeout；已 ready 的不超时
  gate.ready('sglv.showcase'); // 确认 showcase 在 store.home 上，先 ready 再验证不会超时
  const lazyFeature = registry.features.find((f) => f.load === 'lazy' && f.pages.includes('store.home')).id;
  gate.define(lazyFeature, {});
  const hit = gate.tick(now + 31000);
  assert.ok(hit.length > 0);
  assert.ok(!hit.includes('sglv.showcase'));
  assert.ok(!hit.includes(lazyFeature));
  assert.equal(gate.stateOf('family.marks'), 'timeout');
  const c = gate.counts('store.home');
  assert.equal(c.total, 29);
  assert.equal(c.enabled + c.off, 29);
  assert.ok(c.loaded >= 1);
});

test('lazy plan + register plan: store.home split, empty pages skipped, per-URL', () => {
  const f = mkFlags();
  const plan = planPage(registry, f, 'store.home');
  assert.ok(plan.eager.length + plan.idle.length + plan.lazy.length === 25, '只统计已开启功能点（collection / notes 默认关闭）');
  assert.deepEqual(plan.lazy.includes('sglv.ptw'), true);
  assert.ok(plan.eager.includes('tagfilter.library'));
  assert.ok(plan.idle.includes('sglv.marks'));
  assert.ok(plan.idle.includes('family.marks'));
  assert.ok(plan.lazyModules.includes('libview'));
  const lz = createLazy({ bus: createBus(), flags: f });
  assert.equal(lz.request('libview', 'sglv.ptw'), true);
  assert.equal(lz.request('libview', 'sglv.ptw'), false, '同项不重复请求');
  f.set('tagfilter.library', false);
  assert.equal(lz.request('tagfilter', 'tagfilter.library'), false, '关闭项不受理');

  const regs = planRegistrations(registry, f, { coreJs: ['content/boot.js'] });
  const home = regs.find((r) => r.page === 'store.home');
  assert.ok(home.js[0] === 'content/boot.js');
  assert.ok(home.patterns.includes('https://store.steampowered.com/*'));
  // 全关页面不注册
  const f2 = mkFlags();
  f2.setPage('ea', false);
  const regs2 = planRegistrations(registry, f2, { coreJs: ['content/boot.js'] });
  assert.equal(regs2.find((r) => r.page === 'ea'), undefined);
  assert.deepEqual(modulesForPage(registry, f2, 'ea'), []);
  const u = planForUrl(registry, f, 'https://store.steampowered.com/app/730/', { coreJs: ['c.js'] });
  assert.equal(u.page, 'store.app');
  const bp = buildPlan(registry, f.state);
  assert.ok(bp.length > 0 && bp.every((s) => s.id.startsWith('sk-page-') && Array.isArray(s.matches) && s.matches.length));
});

test('hudModel: counts + labels from flags/gate', () => {
  const flags = mkFlags();
  const gate = createGate({ registry, flags, bus: createBus(), diag: createDiag() });
  gate.ready('tagfilter.library');
  const m = hudModel({ registry, flags, gate, pageId: 'store.home', t });
  assert.equal(m.enabled, 25);
  assert.equal(m.loaded, 1);
  assert.equal(m.visible, true);
  assert.equal(m.pillText, '25 项增强');
  assert.equal(m.subText, '已加载 1');
  assert.equal(m.rows.length, 29);
  assert.equal(m.rows.find((r) => r.id === 'tagfilter.library').stateLabel, zh['ui.state.loaded']);
  flags.setPage('store.home', false);
  const m2 = hudModel({ registry, flags, gate, pageId: 'store.home', t });
  assert.equal(m2.visible, false);
  assert.equal(m2.pillText, '0 项增强');
});

test('engine: boot wires core, applies domain/theme/lang, define/ready, remote sync', async () => {
  const adapter = memoryAdapter({ 'sf_script_state': { library: false } });
  let mirrored = null;
  const mirror = { write: (k, v) => { mirrored = { k, v }; }, read: () => null };
  const engine = createEngine({
    registry, locales: { 'zh-CN': zh, 'en-US': en }, adapter, mirror,
    url: 'https://store.steampowered.com/app/730/', navLang: 'zh-CN',
  });
  const SK = await engine.init();
  assert.equal(SK.version, JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version);
  assert.equal(SK.page.id, 'store.app');
  assert.equal(SK.skin.domain, 'store');
  assert.equal(SK.skin.theme, 'dark');
  assert.equal(SK.flags.isOn('sglv.ptw'), false, '迁移生效');
  assert.equal(SK.flags.isOn('family.marks'), true);
  assert.equal(SK.t('ui.hud.loaded', { n: 2 }), '已加载 2');
  assert.equal(SK.define('sglv.ptw', { uiRoots: ['.x'] }), true);
  SK.flags.set('sglv.ptw', true);
  assert.equal(SK.ready('sglv.ptw'), true);
  assert.equal(SK.gate.stateOf('sglv.ptw'), 'loaded');
  assert.equal(SK.hud.mount(), false, '无 doc 不挂 HUD');
  assert.equal(mirrored.k, MIRROR_KEY);

  // 外部同步：另一个标签页改了开关
  const next = normalizeState({ features: { ...SK.flags.state.features, 'family.marks': false }, ui: { lang: 'en-US', theme: 'light' } }, registry);
  SK.syncState(next);
  assert.equal(SK.flags.isOn('family.marks'), false);
  assert.equal(SK.i18n.lang, 'en-US');
  assert.equal(SK.skin.theme, 'light');

  // 扩展包入口
  const pack = SK.pack('gog', { name: 'GOG' });
  const p = pack.page({ id: 'store', domain: 'tools', match: ['^https://www\\.gog\\.com/'], patterns: ['https://www.gog.com/*'] });
  assert.equal(p.id, 'gog:store');
  assert.ok(SK.theme.register('tools', { '--sk-row-h': '36px', '--bad': '1px' }) >= 0);
  assert.equal(SK.diag.recent().some((e) => /not allowed/.test(e.msg)), true, '非白名单 token 被拒并记录');
  assert.equal(SK.pages.match('https://www.gog.com/').id, 'gog:store');
});

test('relay: FLAGS_GET / LAZY_LOAD / HUD_COUNT / FLAGS_SYNC / unknown', async () => {
  const adapter = memoryAdapter({});
  const executed = [];
  const badge = [];
  const synced = [];
  const relay = createRelay({
    registry, adapter,
    scripting: { executeFiles: async (tabId, files) => { executed.push([tabId, files]); return { ok: true }; } },
    action: { setBadgeText: (o) => badge.push(o.text), setBadgeBackgroundColor: () => {} },
    onFlagsChanged: (m) => synced.push(m),
  });
  const g = await relay.handle({ type: MSG.FLAGS_GET }, {});
  assert.equal(g.ok, true);
  assert.equal(Object.keys(g.features).length, 113);
  const l = await relay.handle({ type: MSG.LAZY_LOAD, module: 'libview', feature: 'sglv.ptw' }, { tab: { id: 7 } });
  assert.equal(l.ok, true);
  assert.deepEqual(executed[0][0], 7);
  assert.ok(executed[0][1].includes('library/steam-game-library-viewer.js')); 
  const bad = await relay.handle({ type: MSG.LAZY_LOAD, module: 'family', feature: 'sglv.ptw' }, { tab: { id: 7 } });
  assert.equal(bad.ok, false);
  await relay.handle({ type: MSG.HUD_COUNT, page: 'store.home', enabled: 12, loaded: 3, url: 'https://store.steampowered.com/' }, { tab: { id: 7 } });
  assert.equal(relay.getCount(7).enabled, 12);
  assert.equal(badge[0], '12');
  const cachedFromSettingsTab = await relay.handle({ type: 'SK_GET_CACHED_COUNT', tabId: 0 }, { tab: { id: 99 } });
  assert.equal(cachedFromSettingsTab.ok, true);
  assert.equal(cachedFromSettingsTab.tabId, 7, '设置页标签页带 tabId=0 查询时返回最近业务标签页缓存而非自身 tab.id');
  await relay.handle({ type: MSG.FLAGS_SYNC }, { tab: { id: 7 } });
  assert.equal(synced.length, 1);
  assert.equal((await relay.handle({ type: 'WHAT' }, {})).ok, false);
  assert.equal((await relay.handle(null, {})).ok, false);

  const up = await checkUpdate({
    current: '3.1.0',
    feed: 'https://updates.example.com/steamplus/latest.json',
    fetchImpl: async () => ({ ok: true, status: 200, json: async () => ({ version: '3.2.0', url: 'https://updates.example.com/steamplus/download/SteamPlus-local.zip' }) }),
  });
  assert.equal(up.hasUpdate, true);
  assert.equal(up.latest, '3.2.0');
});