// S2 设置中心与 UI 状态层单测：迁移语义、当前页/按页面视图、模块三态、折叠、搜索过滤、桥元数据与 SolidJS 2 状态流转
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const extReq = createRequire(new URL('../apps/extension/package.json', import.meta.url));
const { createRoot, flush } = await import(extReq.resolve('solid-js'));

import {
  REGISTRY as registry,
  createBus,
  createDiag,
  createI18n,
  createFlags,
  createGate,
  createStore,
  memoryAdapter,
  normalizeState,
  defaultState,
  buildPageView,
  buildPagesOverview,
  buildGroups,
  filterGroups,
  toggleCollapsed,
  isCollapsed,
  moduleStateKey,
  featureRow,
  filterSettingsGroups,
  moduleGroupBuckets,
  moduleEnText,
  groupLabel,
  aggregateAuthors,
  createBridgeMeta,
} from '../packages/core/src/index.ts';
import { createExtensionApp } from '../apps/extension/src/ui/store.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const zh = JSON.parse(fs.readFileSync(path.join(ROOT, 'packages/core/i18n/zh-CN.json'), 'utf8'));
const en = JSON.parse(fs.readFileSync(path.join(ROOT, 'packages/core/i18n/en-US.json'), 'utf8'));
const i18n = createI18n({ locales: { 'zh-CN': zh, 'en-US': en } });
const t = (k, v) => i18n.t(k, v);

function mk(over = {}) {
  const bus = createBus();
  const diag = createDiag();
  const state = normalizeState({ ...defaultState(registry, 1), ...over }, registry);
  const flags = createFlags({ registry, state, bus, persist: null, mirror: null });
  const gate = createGate({ registry, flags, bus, diag });
  return { bus, diag, flags, gate };
}

test('migrate: wishlist→wishlist 模块，wishlisthelper 默认关闭/locale 不受影响；store 迁移落 sk.v2', async () => {
  const adapter = memoryAdapter({ sf_script_state: { wishlist: false, library: false } });
  const store = createStore({ adapter, registry });
  const st = await store.load();
  assert.ok(registry.features.filter((f) => f.module === 'wishlist').every((f) => st.features[f.id] === false));
  assert.equal(st.features['wishlisthelper.filter'], false);
  assert.ok(registry.features.filter((f) => f.module === 'libview').every((f) => st.features[f.id] === false));
  assert.equal(st.migratedFrom, '2.12.0');
  assert.equal(adapter._data['sk.v2'].ui.lang, 'auto');
  assert.equal(st.ui.hud, true);
});

test('list-view: 当前页（store.home）分组 / 计数 / 模块三态', () => {
  const { flags, gate } = mk();
  const v = buildPageView({ registry, flags, gate, pageId: 'store.home', t });
  assert.equal(v.page.id, 'store.home');
  assert.equal(v.pageName, zh['page.store.home.name']);
  assert.equal(v.total, 29);
  assert.equal(v.enabled, 25);
  assert.deepEqual(v.groups.map((g) => g.id), ['libview', 'family', 'tagfilter', 'freelib', 'ai', 'collection', 'notes', 'psplus', 'tidy']);
  assert.equal(v.groups[0].total, 12);
  assert.equal(v.groups[0].state, 'on');
  assert.ok(v.groups[0].features.every((f) => f.authors.length > 0 && f.license === 'MIT'));

  flags.set('tagfilter.library', false);
  const v2 = buildPageView({ registry, flags, gate, pageId: 'store.home', t });
  const tg = v2.groups.find((g) => g.id === 'tagfilter');
  assert.equal(tg.state, 'partial');
  assert.equal(tg.onCount, 0);
  assert.equal(v2.enabled, 24);
  assert.equal(moduleStateKey(tg.state), 'ui.module.partial');
  assert.equal(featureRow(registry.features.find((f) => f.id === 'tagfilter.library'), flags, gate).on, false);
});

test('list-view: 未匹配页面回落到全部功能点视图（35 模块 / 113 项，默认全展开）', () => {
  const { flags, gate } = mk();
  const v = buildPageView({ registry, flags, gate, pageId: null, t });
  assert.equal(v.unmatched, true);
  assert.equal(v.page, null);
  assert.equal(v.pageName, zh['ui.popup.allFeatures']);
  assert.equal(v.total, 113);
  assert.equal(v.enabled, 104);
  assert.equal(v.groups.length, registry.modules.length);
  assert.equal(v.groups.reduce((a, g) => a + g.features.length, 0), 113);
  const DEFAULT_OFF = ['collection', 'notes', 'showcase', 'inventory', 'psplus', 'tidy', 'keyscan', 'wishlisthelper'];
  assert.equal(v.groups.filter((g) => !DEFAULT_OFF.includes(g.id) && g.id !== 'activity').every((g) => g.state === 'on'), true);
  assert.equal(v.groups.find((g) => g.id === 'activity').state, 'partial', 'activity.bulklike 写账户默认关闭，模块处于部分开启');
  assert.equal(v.groups.filter((g) => DEFAULT_OFF.includes(g.id)).every((g) => g.state === 'off'), true, '需自建 Hub / 写入账户 / 第三方归档的模块默认关闭');
  assert.equal(isCollapsed(flags.getUi('collapsed'), 'libview'), false, '默认全部展开');

  const unknown = buildPageView({ registry, flags, gate, pageId: 'not.a.real.page', t });
  assert.equal(unknown.unmatched, true);
  assert.equal(unknown.total, 113);

  flags.set('sglv.ptw', false);
  const v2 = buildPageView({ registry, flags, gate, pageId: null, t });
  assert.equal(v2.enabled, 103);
  const lib = v2.groups.find((g) => g.id === 'libview');
  assert.equal(lib.state, 'partial');
  assert.ok(t('ui.popup.unmatched', { n: v2.total }).includes('113'));
});

test('list-view: 按页面总览排序（store→community→tools）与计数', () => {
  const { flags } = mk();
  const pages = buildPagesOverview({ registry, flags, t });
  assert.equal(pages.length, 32);
  const domains = pages.map((p) => p.domain);
  const lastStore = domains.lastIndexOf('store');
  const firstCommunity = domains.indexOf('community');
  const lastCommunity = domains.indexOf('community');
  const firstTools = domains.indexOf('tools');
  assert.ok(lastStore < firstCommunity && lastCommunity < firstTools, '域名分组有序');
  const home = pages.find((p) => p.id === 'store.home');
  assert.equal(home.total, 29);
  assert.equal(home.enabled, 25);
  assert.ok(home.modules.includes('libview'));
  assert.equal(pages.find((p) => p.id === 'ea').total, 3);
});

test('list-view: 搜索过滤（模块名 / 功能点名 / 描述）+ 折叠状态', () => {
  const { flags, gate } = mk();
  const v = buildPageView({ registry, flags, gate, pageId: 'store.home', t });
  const hit = filterGroups(v.groups, 'tagfilter');
  assert.equal(hit.length, 1);
  assert.equal(hit[0].id, 'tagfilter');
  const byDesc = filterGroups(v.groups, '愿望单');
  assert.ok(byDesc.length >= 1);
  assert.ok(byDesc.every((g) => g.features.every((f) => `${f.name}${f.desc}`.includes('愿望单'))));
  assert.equal(filterGroups(v.groups, '').length, v.groups.length);
  assert.equal(filterGroups(v.groups, '绝不存在xyz').length, 0);

  const c1 = toggleCollapsed([], 'libview');
  assert.deepEqual(c1, ['libview']);
  assert.equal(isCollapsed(c1, 'libview'), true);
  assert.deepEqual(toggleCollapsed(c1, 'libview'), []);
  flags.setUi({ collapsed: c1 });
  assert.deepEqual(flags.getUi('collapsed'), ['libview']);
});

test('module-meta & bridge-meta: 分组桶、中英检索过滤、桥接元数据完整性', () => {
  const { flags, gate } = mk();
  const buckets = moduleGroupBuckets(registry);
  assert.ok(buckets.length >= 5);
  assert.equal(buckets.reduce((n, b) => n + b.modules.length, 0), 35);
  assert.ok(groupLabel(t, buckets[0].name).length > 0);
  assert.ok(moduleEnText('libview', 'Steam 游戏库查看器').includes('Library'));

  const groups = buildGroups({ registry, flags, gate, t });
  const byAuthor = filterSettingsGroups(groups, 'oXnMe', t);
  assert.ok(byAuthor.length >= 3);
  const byFid = filterSettingsGroups(groups, 'activity.filter', t);
  assert.equal(byFid.length, 1);
  assert.equal(byFid[0].features[0].id, 'activity.filter');

  const meta = createBridgeMeta();
  assert.equal(Object.keys(meta.DEFAULTS).length, 113);
  assert.equal(meta.EFFECT_MODES['activity.filter'], 'reload');
  assert.equal(meta.EFFECT_MODES['activity.waterfall'], 'reload');
  assert.equal(meta.EFFECT_MODES['badges.grid'], 'reload');
  assert.equal(meta.EFFECT_MODES['activity.hover'], undefined);
  assert.ok(Array.isArray(meta.FAB_SPECS) && meta.FAB_SPECS.length > 0);
  assert.ok(Array.isArray(meta.MODULE_FEATURES.libview) && meta.MODULE_FEATURES.libview.length === 13);
});

test('solid store: createExtensionApp 响应式信号与模块三态流转', () => {
  let dispose = () => {};
  try {
    createRoot((d) => {
      dispose = d;
      const app = createExtensionApp({ needUrl: false });
      flush();
      assert.equal(app.VERSION, JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version);
      assert.equal(app.isFeatureOn('sglv.ptw'), true);
      assert.equal(app.moduleState('libview'), 'on');

      app.setFeature('sglv.ptw', false);
      flush();
      assert.equal(app.isFeatureOn('sglv.ptw'), false);
      assert.equal(app.moduleState('libview'), 'partial');

      app.toggleModule('libview');
      flush();
      assert.equal(app.moduleState('libview'), 'on');
      assert.equal(app.isFeatureOn('sglv.ptw'), true);

      app.setModule('libview', false);
      flush();
      assert.equal(app.moduleState('libview'), 'off');

      app.setLang('en-US');
      flush();
      assert.equal(app.lang(), 'en-US');
      assert.match(app.t('ui.tab.about'), /About/i);

      app.setTheme('light');
      flush();
      assert.equal(app.theme(), 'light');

      app.toggleCollapse('libview');
      flush();
      assert.equal(app.isCollapsed('libview'), true);
    });
  } finally {
    dispose();
  }
});

test('about: 作者聚合表（按功能点数降序，按多作者累计）', () => {
  const rows = aggregateAuthors(registry);
  const total = rows.reduce((a, r) => a + r.features, 0);
  const expected = registry.features.reduce((a, f) => a + f.authors.length, 0);
  assert.equal(total, expected, '多作者功能点按作者各计一次');
  assert.equal(rows[0].author, 'SmallRob');
  assert.ok(rows.some((r) => r.author === 'SmallRob' && r.modules.includes('family')));
  assert.ok(!rows.some((r) => r.author === 'steam-card-view'), 'steam-card-view 不单独作为作者');
  const srRow = rows.find((r) => r.author === 'SmallRob');
  for (const mid of ['wishlist', 'cart', 'calendar']) assert.ok(srRow && srRow.modules.includes(mid), 'SmallRob 关联 ' + mid);
  assert.ok(rows.every((r) => r.license.split(' / ').every((l) => l === 'MIT' || l === 'GPL-3.0')));
  const familyAuthor = rows.find((r) => r.modules.includes('family'));
  assert.ok(familyAuthor && familyAuthor.license.includes('GPL-3.0'), 'family 贡献者需标注 GPL-3.0');
  for (let i = 1; i < rows.length; i += 1) assert.ok(rows[i - 1].features >= rows[i].features);
});



