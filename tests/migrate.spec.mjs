// S2 设置中心单测：迁移语义、当前页/按页面视图、模块三态、折叠、搜索过滤、UI 组件渲染（假 DOM）
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import '../src/core/registry.generated.js';
import { createBus } from '../src/core/bus.js';
import { createDiag } from '../src/core/diag.js';
import { createI18n } from '../src/core/i18n.js';
import { createFlags } from '../src/core/flags.js';
import { createGate } from '../src/core/gate.js';
import { createStore, memoryAdapter, normalizeState, defaultState } from '../src/core/storage.js';
import {
  buildPageView, buildPagesOverview, buildGroups, filterGroups,
  toggleCollapsed, isCollapsed, moduleStateKey, featureRow,
} from '../src/core/list-view.js';
import { makeSwitch, makeAccordion, renderGroups, h } from '../src/ui/ui-kit.js';
import { aggregateAuthors } from '../src/ui/about-view.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const registry = globalThis.__SK_REGISTRY__;
const zh = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/i18n/zh-CN.json'), 'utf8'));
const en = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/i18n/en-US.json'), 'utf8'));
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

/** 极简假 DOM：够 ui-kit 跑通 */
function fakeDoc() {
  const node = (tag, text) => ({
    tag, className: '', textContent: text || '', attrs: {}, dataset: {}, children: [], listeners: {},
    parentNode: null, checked: false, indeterminate: false, title: '',
    get firstChild() { return this.children[0] || null; },
    appendChild(c) { if (c.tag === '#frag') { for (const x of c.children) { x.parentNode = this; this.children.push(x); } return c; } c.parentNode = this; this.children.push(c); return c; },
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); return c; },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return this.attrs[k]; },
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); },
    dispatch(type) { for (const fn of this.listeners[type] || []) fn({ target: this }); },
  });
  return {
    createElement: (tag) => node(tag),
    createTextNode: (text) => node('#text', text),
    createDocumentFragment: () => { const f = node('#frag'); f.appendChild = function (c) { this.children.push(c); return c; }; return f; },
  };
}

const walk = (n, fn) => { fn(n); for (const c of n.children || []) walk(c, fn); };
const findAll = (root, pred) => { const out = []; walk(root, (n) => { if (pred(n)) out.push(n); }); return out; };

test('migrate: wishlist→wishlist 模块，wishlistpage/locale 不受影响；store 迁移落 sk.v2', async () => {
  const adapter = memoryAdapter({ sf_script_state: { wishlist: false, library: false } });
  const store = createStore({ adapter, registry });
  const st = await store.load();
  assert.ok(registry.features.filter((f) => f.module === 'wishlist').every((f) => st.features[f.id] === false));
  assert.ok(registry.features.filter((f) => f.module === 'wishlistpage').every((f) => st.features[f.id] === true));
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

test('list-view: 未匹配页面回落到全部功能点视图（35 模块 / 110 项，默认全展开）', () => {
  const { flags, gate } = mk();
  const v = buildPageView({ registry, flags, gate, pageId: null, t });
  assert.equal(v.unmatched, true);
  assert.equal(v.page, null);
  assert.equal(v.pageName, zh['ui.popup.allFeatures']);
  assert.equal(v.total, 110);
  assert.equal(v.enabled, 103);
  assert.equal(v.groups.length, registry.modules.length);
  assert.equal(v.groups.reduce((a, g) => a + g.features.length, 0), 110);
  const DEFAULT_OFF = ['collection', 'notes', 'showcase', 'inventory', 'psplus', 'tidy', 'keyscan'];
  assert.equal(v.groups.filter((g) => !DEFAULT_OFF.includes(g.id)).every((g) => g.state === 'on'), true);
  assert.equal(v.groups.filter((g) => DEFAULT_OFF.includes(g.id)).every((g) => g.state === 'off'), true, '需自建 Hub / 写入账户 / 第三方归档的模块默认关闭');
  assert.equal(isCollapsed(flags.getUi('collapsed'), 'libview'), false, '默认全部展开');

  const unknown = buildPageView({ registry, flags, gate, pageId: 'not.a.real.page', t });
  assert.equal(unknown.unmatched, true);
  assert.equal(unknown.total, 110);

  flags.set('sglv.ptw', false);
  const v2 = buildPageView({ registry, flags, gate, pageId: null, t });
  assert.equal(v2.enabled, 102);
  const lib = v2.groups.find((g) => g.id === 'libview');
  assert.equal(lib.state, 'partial');
  assert.ok(t('ui.popup.unmatched', { n: v2.total }).includes('110'));
});

test('list-view: 按页面总览排序（store→community→tools）与计数', () => {
  const { flags } = mk();
  const pages = buildPagesOverview({ registry, flags, t });
  assert.equal(pages.length, 32);
  const domains = pages.map((p) => p.domain);
  const lastStore = domains.lastIndexOf('store');
  const firstCommunity = domains.indexOf('community');
  const lastCommunity = domains.lastIndexOf('community');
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

test('ui-kit: 开关 / 手风琴 / 行渲染（假 DOM）', () => {
  const doc = fakeDoc();
  const { flags, gate } = mk();
  flags.set('tagfilter.library', false); // tagfilter → partial
  const view = buildPageView({ registry, flags, gate, pageId: 'store.home', t });

  let toggled = null, moduleToggled = null, rowToggled = null;
  const list = doc.createElement('div');
  renderGroups(doc, list, view.groups, {
    t,
    isCollapsed: (id) => id === 'ai',
    onToggleCollapse: () => {},
    onToggleModule: (id, v) => { moduleToggled = [id, v]; },
    onToggleFeature: (id, v) => { rowToggled = [id, v]; },
  });
  const mods = findAll(list, (n) => n.tag === 'section');
  assert.equal(mods.length, 9);
  assert.ok(mods[0].className.includes('open'));
  const ai = mods.find((m) => m.dataset.module === 'ai');
  assert.equal(ai.className.includes('open'), false, '折叠模块无 open');
  const tagMod = mods.find((m) => m.dataset.module === 'tagfilter');
  const tagInput = findAll(tagMod, (n) => n.tag === 'input')[0];
  assert.equal(tagInput.indeterminate, true, 'partial → 三态开关 indeterminate');
  assert.equal(tagInput.checked, true);
  tagInput.dispatch('change');
  assert.deepEqual(moduleToggled, ['tagfilter', true]);

  const rows = findAll(tagMod, (n) => n.className.startsWith('row'));
  assert.equal(rows.length, 1, 'store.home 上 tagfilter 仅 tagfilter.library 一项');
  const offRow = rows.find((r) => r.dataset.id === 'tagfilter.library');
  assert.ok(offRow.className.includes('is-off'));
  const rowInput = findAll(offRow, (n) => n.tag === 'input')[0];
  assert.equal(rowInput.checked, false);
  rowInput.checked = true; // 模拟用户勾选
  rowInput.dispatch('change');
  assert.deepEqual(rowToggled, ['tagfilter.library', true]);

  // 作者徽章与加载标记存在
  const badges = findAll(mods[0], (n) => n.className === 'by');
  assert.ok(badges.length > 0 && badges[0].textContent.includes('SmallRob'));
  const vers = findAll(mods[0], (n) => n.className.startsWith('ver'));
  assert.ok(vers.length > 0 && vers.every((v) => v.textContent === zh['ui.load.lazy'])); 

  // 开关组件：普通 & indeterminate
  const sw = makeSwitch(doc, { checked: true, onChange: (v) => { toggled = v; } });
  const input = findAll(sw.el, (n) => n.tag === 'input')[0];
  input.dispatch('change');
  assert.equal(toggled, true);
  assert.equal(h(doc, 'div', { text: 'x', class: 'a' }).textContent, 'x');

  const empty = doc.createElement('div');
  renderGroups(doc, empty, [], { t });
  assert.equal(empty.children[0].className, 'empty');
  assert.equal(empty.children[0].textContent, zh['ui.hud.empty']);
});

test('about: 作者聚合表（按功能点数降序，合计 110）', () => {
  const rows = aggregateAuthors(registry);
  const total = rows.reduce((a, r) => a + r.features, 0);
  const expected = registry.features.reduce((a, f) => a + f.authors.length, 0);
  assert.equal(total, expected, '多作者功能点按作者各计一次');
  assert.equal(rows[0].author, 'SmallRob');
  assert.ok(rows.some((r) => r.author === 'SmallRob' && r.modules.includes('family')));
  assert.ok(rows.every((r) => r.license === 'MIT'));
  for (let i = 1; i < rows.length; i += 1) assert.ok(rows[i - 1].features >= rows[i].features);
});