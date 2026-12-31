// 打包产物 content/boot.js IIFE 启动冒烟测试：
// 在带最小 DOM / chrome.storage 桩的 Node vm 沙箱中真实执行打包后的内容脚本 bundle，
// 捕获「作用域变量拼写错误（ReferenceError）、打包子集转换错误、启动顺序中断」导致的外围组件与存储订阅漏挂。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { buildDebugPack } from '../build/debug-pack.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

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
        set cssText(v) { this._m.clear(); String(v || '').split(';').forEach((p) => { const i = p.indexOf(':'); if (i > 0) this._m.set(p.slice(0, i).trim(), p.slice(i + 1).trim()); }); },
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
    // 支持最常见的 #id / .class / tag / 简单后代组合（测试桩够用即可）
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

test('content/boot.js bundle 冒烟：IIFE 完整启动、无 ReferenceError、存储订阅/FAB Dock/Toast 全部挂载', async () => {
  buildDebugPack();
  const outDir = path.join(ROOT, 'dist/steamkit-crx-2.20.0-debug');
  const code = fs.readFileSync(path.join(outDir, 'content/boot.js'), 'utf8');

  const { doc, byId, all, docListeners } = createMiniDom();
  const storageListeners = [];
  const runtimeMsgListeners = [];
  const lsMap = new Map();
  const consoleErrors = [];
  const store = {};

  const chromeStub = {
    runtime: {
      id: 'test-extension-id',
      getManifest: () => ({ version: '2.20.0' }),
      getURL: (p) => 'chrome-extension://test-extension-id/' + p,
      sendMessage: (_m, cb) => { if (typeof cb === 'function') cb({ ok: true }); return Promise.resolve({ ok: true }); },
      onMessage: { addListener: (fn) => runtimeMsgListeners.push(fn) },
      openOptionsPage: () => Promise.resolve(),
    },
    storage: {
      local: {
        get: (keys) => {
          if (typeof keys === 'string') return Promise.resolve(keys in store ? { [keys]: store[keys] } : {});
          if (Array.isArray(keys)) { const o = {}; for (const k of keys) if (k in store) o[k] = store[k]; return Promise.resolve(o); }
          return Promise.resolve({ ...store });
        },
        set: (obj) => { Object.assign(store, obj); return Promise.resolve(); },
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
    navigator: { language: 'zh-CN', userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0' },
    location: { href: 'https://steamcommunity.com/id/tester/home', hostname: 'steamcommunity.com', pathname: '/id/tester/home', protocol: 'https:', reload() {} },
    localStorage: { getItem: (k) => (lsMap.has(k) ? lsMap.get(k) : null), setItem: (k, v) => lsMap.set(k, String(v)), removeItem: (k) => lsMap.delete(k) },
    chrome: chromeStub,
    MutationObserver: class { constructor() {} observe() {} disconnect() {} },
    CustomEvent: class { constructor(type, init) { this.type = type; this.detail = init && init.detail; } },
    Event: class { constructor(type) { this.type = type; } },
    setTimeout, clearTimeout, setInterval, clearInterval,
    queueMicrotask,
    getComputedStyle: () => ({ position: 'fixed', display: 'flex', visibility: 'visible', opacity: '1' }),
  };
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: 'content/boot.js' });

  // 等待异步 init 完成
  await new Promise((r) => setTimeout(r, 350));

  assert.equal(doc.documentElement.getAttribute('data-sk-boot-error'), null, 'data-sk-boot-error 应为空');
  assert.equal(consoleErrors.filter((e) => e.includes('boot failed')).length, 0, '不得出现 [SteamKit] boot failed');
  assert.ok(byId.has('sk-hud'), 'HUD 宿主应挂载');
  assert.ok(byId.has('sk-fab-dock-off') && byId.has('sk-fab-dock-pos'), 'FAB Dock 样式节点应挂载');
  assert.ok(byId.has('sk-reload-toast'), '刷新提示 Toast 宿主应挂载');
  assert.ok(storageListeners.length >= 1, '必须注册 chrome.storage.onChanged 监听');

  // 模拟外部设置页写入 sk.v2（关闭 activity.filter）→ 本页 flags 内存必须同步为 false
  const base = store['sk.v2'];
  assert.ok(base && base.features, 'sk.v2 状态已由 store.load 落盘');
  const next = { ...base, features: { ...base.features, 'activity.filter': false } };
  store['sk.v2'] = next;
  for (const fn of storageListeners) fn({ 'sk.v2': { newValue: next, oldValue: base } }, 'local');
  await new Promise((r) => setTimeout(r, 200));

  assert.ok(sandbox.__SK__, 'window.__SK__ 内核实例应挂载');
  assert.equal(sandbox.__SK__.flags.isOn('activity.filter'), false, '外部修改 sk.v2 后 flags 内存应立即同步为 false');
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
