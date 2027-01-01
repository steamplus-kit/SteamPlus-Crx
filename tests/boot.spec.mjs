// WXT 打包产物 content-scripts/{bridge,boot}.js 启动冒烟测试：
// 在带最小 DOM / chrome.storage 桩的 vm 沙箱中真实执行 WXT 构建后的内容脚本 bundle，
// 验证 document_start 开关桥与 document_idle 内核/HUD/FAB Dock/刷新提示完整挂载且无 ReferenceError。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { ensureWxtBuild } from '../build/debug-pack.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WXT_OUT = path.join(ROOT, 'apps', 'extension', '.output', 'chrome-mv3');

function createMiniDom() {
  const byId = new Map();
  const all = [];
  const docListeners = {};

  function makeEl(tag) {
    const el = {
      tagName: String(tag || 'div').toUpperCase(),
      tag: String(tag || 'div').toUpperCase(),
      nodeType: 1,
      id: '',
      className: '',
      textContent: '',
      innerHTML: '',
      hidden: false,
      style: {
        _m: new Map(),
        setProperty(k, v) { this._m.set(k, String(v)); },
        getPropertyValue(k) { return this._m.get(k) || ''; },
        removeProperty(k) { this._m.delete(k); },
        get cssText() { return [...this._m.entries()].map(([k, v]) => `${k}:${v}`).join(';'); },
        set cssText(v) {
          this._m.clear();
          String(v || '').split(';').forEach((p) => {
            const i = p.indexOf(':');
            if (i > 0) this._m.set(p.slice(0, i).trim(), p.slice(i + 1).trim());
          });
        },
      },
      dataset: {},
      children: [],
      childNodes: [],
      parentNode: null,
      isConnected: true,
      shadowRoot: null,
      attributes: {},
      _listeners: {},
      setAttribute(k, v) {
        this.attributes[k] = String(v);
        if (k === 'id') { this.id = String(v); byId.set(this.id, this); }
        if (k.startsWith('data-')) this.dataset[k.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = String(v);
      },
      get firstChild() { return this.childNodes[0] || null; },
      getAttribute(k) { return k in this.attributes ? this.attributes[k] : null; },
      removeAttribute(k) { delete this.attributes[k]; },
      appendChild(c) {
        if (!c) return c;
        c.parentNode = this;
        this.children.push(c);
        this.childNodes.push(c);
        all.push(c);
        if (c.id) byId.set(c.id, c);
        return c;
      },
      removeChild(c) {
        this.children = this.children.filter((x) => x !== c);
        this.childNodes = this.childNodes.filter((x) => x !== c);
        c.parentNode = null;
        return c;
      },
      remove() { if (this.parentNode) this.parentNode.removeChild(this); },
      insertBefore(c, ref) {
        if (!ref) return this.appendChild(c);
        c.parentNode = this;
        const i = this.children.indexOf(ref);
        this.children.splice(i < 0 ? this.children.length : i, 0, c);
        return c;
      },
      addEventListener(type, fn) { (this._listeners[type] = this._listeners[type] || []).push(fn); },
      removeEventListener(type, fn) { this._listeners[type] = (this._listeners[type] || []).filter((f) => f !== fn); },
      dispatchEvent(ev) {
        (this._listeners[ev.type] || []).forEach((f) => f(ev));
        if (this === doc.documentElement) (docListeners[ev.type] || []).forEach((f) => f(ev));
        return true;
      },
      attachShadow() {
        const s = makeEl('div');
        s.host = this;
        this.shadowRoot = s;
        return s;
      },
      querySelector(sel) { return this.querySelectorAll(sel)[0] || null; },
      querySelectorAll(sel) { return queryWithin(this, sel); },
      closest() { return null; },
      getBoundingClientRect() { return { left: 1300, top: 700, right: 1350, bottom: 750, width: 50, height: 50 }; },
      getClientRects() { return [this.getBoundingClientRect()]; },
      click() {},
      focus() {},
    };
    return el;
  }

  function queryWithin(rootEl, sel) {
    const s = String(sel || '').trim();
    const last = s.split(/\s+/).pop();
    const pool = [];
    (function walk(n) {
      for (const c of n.children || []) { pool.push(c); walk(c); }
    })(rootEl === doc ? doc.body : rootEl);
    return pool.filter((el) => {
      if (last.startsWith('#')) return el.id === last.slice(1) || el.getAttribute('id') === last.slice(1);
      if (last.startsWith('.')) {
        const cls = last.slice(1).replace(/\[.*\]$/, '');
        return String(el.className || '').split(/\s+/).includes(cls);
      }
      return el.tagName === last.toUpperCase();
    });
  }

  const doc = makeEl('#document');
  doc.nodeType = 9;
  doc.readyState = 'complete';
  doc.styleSheets = [];
  doc.head = makeEl('head');
  doc.body = makeEl('body');
  doc.documentElement = makeEl('html');
  doc.documentElement.appendChild(doc.head);
  doc.documentElement.appendChild(doc.body);
  doc.createElement = (t) => makeEl(t);
  doc.createElementNS = (_ns, t) => makeEl(t);
  doc.createTextNode = (t) => ({ nodeType: 3, textContent: String(t), nodeValue: String(t) });
  doc.getElementById = (id) => byId.get(id) || all.find((e) => e.id === id && e.parentNode) || null;
  doc.querySelector = (sel) => queryWithin(doc.body, sel)[0] || (doc.documentElement && matchSingle(doc.documentElement, sel) ? doc.documentElement : null);
  doc.querySelectorAll = (sel) => queryWithin(doc.body, sel);
  doc.addEventListener = (type, fn) => { (docListeners[type] = docListeners[type] || []).push(fn); };
  doc.removeEventListener = (type, fn) => { docListeners[type] = (docListeners[type] || []).filter((f) => f !== fn); };
  doc.dispatchEvent = (ev) => { (docListeners[ev.type] || []).forEach((f) => f(ev)); return true; };
  function matchSingle(el, sel) {
    const s = String(sel || '');
    if (s.startsWith('#')) return el.id === s.slice(1);
    return false;
  }
  return { doc, byId, all, docListeners };
}

test('WXT content-scripts/{bridge,boot}.js bundle 冒烟：完整启动、无 ReferenceError、存储订阅/FAB Dock/Toast 全部挂载', async () => {
  if (!fs.existsSync(path.join(WXT_OUT, 'content-scripts', 'boot.js'))) {
    ensureWxtBuild();
  }
  const bridgeCode = fs.readFileSync(path.join(WXT_OUT, 'content-scripts', 'bridge.js'), 'utf8');
  const bootCode = fs.readFileSync(path.join(WXT_OUT, 'content-scripts', 'boot.js'), 'utf8');

  const { doc, byId, all, docListeners } = createMiniDom();
  const storageListeners = [];
  const runtimeMsgListeners = [];
  const lsMap = new Map();
  const consoleErrors = [];
  const store = {};

  const chromeStub = {
    runtime: {
      id: 'test-extension-id',
      getManifest: () => ({ version: '3.1.0' }),
      getURL: (p) => 'chrome-extension://test-extension-id/' + String(p || '').replace(/^\//, ''),
      sendMessage: (_m, cb) => { if (typeof cb === 'function') cb({ ok: true }); return Promise.resolve({ ok: true }); },
      onMessage: { addListener: (fn) => runtimeMsgListeners.push(fn) },
      openOptionsPage: () => Promise.resolve(),
    },
    storage: {
      local: {
        get: (keys, cb) => {
          let out;
          if (typeof keys === 'string') out = keys in store ? { [keys]: store[keys] } : {};
          else if (Array.isArray(keys)) { out = {}; for (const k of keys) if (k in store) out[k] = store[k]; }
          else out = { ...store };
          if (typeof cb === 'function') cb(out);
          return Promise.resolve(out);
        },
        set: (obj, cb) => { Object.assign(store, obj); if (typeof cb === 'function') cb(); return Promise.resolve(); },
      },
      onChanged: { addListener: (fn) => storageListeners.push(fn) },
    },
    i18n: { getUILanguage: () => 'zh-CN' },
  };

  const sandbox = {
    console: {
      log() {}, info() {}, debug() {},
      warn() {},
      error: (...args) => { consoleErrors.push(args.map((a) => (a && a.stack) ? a.stack : String(a)).join(' ')); },
    },
    document: doc,
    navigator: { language: 'zh-CN', userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/131.0' },
    location: { href: 'https://steamcommunity.com/id/tester/home', origin: 'https://steamcommunity.com', hostname: 'steamcommunity.com', pathname: '/id/tester/home', protocol: 'https:', reload() {} },
    localStorage: { getItem: (k) => (lsMap.has(k) ? lsMap.get(k) : null), setItem: (k, v) => lsMap.set(k, String(v)), removeItem: (k) => lsMap.delete(k) },
    chrome: chromeStub,
    browser: chromeStub,
    URL,
    URLSearchParams,
    AbortController,
    AbortSignal,
    performance,
    MutationObserver: class { constructor() {} observe() {} disconnect() {} },
    ResizeObserver: class { constructor() {} observe() {} disconnect() {} },
    CustomEvent: class { constructor(type, init) { this.type = type; this.detail = init && init.detail; } },
    Event: class { constructor(type) { this.type = type; } },
    MessageEvent: class { constructor(type, init) { this.type = type; this.data = init && init.data; } },
    setTimeout, clearTimeout, setInterval, clearInterval,
    requestAnimationFrame: (cb) => setTimeout(cb, 0),
    cancelAnimationFrame: clearTimeout,
    queueMicrotask,
    postMessage() {},
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() { return true; },
    matchMedia: () => ({ matches: true, addEventListener() {}, removeEventListener() {} }),
    getComputedStyle: () => ({ position: 'fixed', display: 'flex', visibility: 'visible', opacity: '1' }),
  };
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  sandbox.top = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);

  // 1) document_start: 执行 bridge.js
  vm.runInContext(bridgeCode, sandbox, { filename: 'content-scripts/bridge.js' });
  assert.equal(sandbox.__SK_BRIDGE_LOADED__, true, '开关桥应同步就绪');
  assert.equal(sandbox.__SK_ON__('activity.filter'), true);
  assert.ok(byId.has('__sk_off_style'), '应挂载 #__sk_off_style');

  // 2) document_idle: 执行 boot.js
  vm.runInContext(bootCode, sandbox, { filename: 'content-scripts/boot.js' });
  await new Promise((r) => setTimeout(r, 400));

  assert.equal(doc.documentElement.getAttribute('data-sk-boot-error'), null, 'data-sk-boot-error 应为空');
  assert.equal(consoleErrors.filter((e) => e.includes('boot failed')).length, 0, '不得出现 [SteamPlus] boot failed');
  assert.ok(byId.has('sk-hud'), 'HUD 宿主应挂载');
  assert.ok(byId.has('sk-fab-dock-off') && byId.has('sk-fab-dock-pos'), 'FAB Dock 样式节点应挂载');
  assert.ok(byId.has('sk-reload-toast'), '刷新提示 Toast 宿主应挂载');
  assert.ok(storageListeners.length >= 1, '必须注册 chrome.storage.onChanged 监听');

  // 3) 模拟外部设置页写入 sk.v2（关闭 activity.filter）→ 桥与内核立即同步
  const base = store['sk.v2'];
  assert.ok(base && base.features, 'sk.v2 状态已由 store.load 落盘');
  const next = { ...base, features: { ...base.features, 'activity.filter': false, 'activity.waterfall': false } };
  store['sk.v2'] = next;
  for (const fn of storageListeners) fn({ 'sk.v2': { newValue: next, oldValue: base } }, 'local');
  await new Promise((r) => setTimeout(r, 220));

  assert.ok(sandbox.__SK__, 'window.__SK__ 内核实例应挂载');
  assert.equal(sandbox.__SK__.flags.isOn('activity.filter'), false, '外部修改 sk.v2 后 flags 内存应立即同步为 false');
  assert.equal(sandbox.__SK_ON__('activity.filter'), false, '开关桥实时状态应同步为 false');
  assert.equal(sandbox.__SK_BOOT_ON__('activity.filter'), true, 'reload 类功能启动基线在刷新前保持 true');
  assert.match(byId.get('__sk_off_style').textContent, /body #sf-waterfall-btn/, '瀑布流 FAB 入口实时写入隐藏 CSS');

  // HUD 列表懒渲染：模拟点击胶囊展开面板后断言 pending 行
  const pillEl = all.find((el) => el.id === 'sk-hud-pill');
  assert.ok(pillEl, 'HUD 胶囊按钮存在');
  (pillEl._listeners.click || []).forEach((fn) => fn({ type: 'click' }));
  await new Promise((r) => setTimeout(r, 120));
  const hudRow = all.filter((el) => el.dataset && el.dataset.id === 'activity.filter').pop();
  assert.ok(hudRow, 'HUD 应渲染 activity.filter 功能点行');
  assert.equal(hudRow.dataset.state, 'pending', '启动时开启而当前关闭的 activity.filter 在 HUD 行应处于 pending（待刷新）状态');
  assert.ok(docListeners['__sk_flags_changed'] && docListeners['__sk_flags_changed'].length >= 1, '应监听 __sk_flags_changed');
});
