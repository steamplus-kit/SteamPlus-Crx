/* SteamPlus v3 开关桥（原生脚本，静态 document_start 注入到 ISOLATED；亦前置到 MAIN 世界业务链）
 * 职责：
 *  1. 维护 window.__SF_STATE__（上游 24 包外层开关守卫读）与 localStorage.__sf_state_cache
 *  2. 维护 window.__SK_FLAGS__ / window.__SK_ON__(featureId)（代码级功能点补丁守卫读）
 *  3. 按 HIDE_MAP 注入 display:none 样式：关闭立即隐藏、重开无损恢复 DOM 与内部状态
 *  4. ISOLATED 与 MAIN 两个 JS world 之间通过 localStorage 镜像 + window.postMessage 同步
 */
(function () {
  'use strict';
  var META = globalThis.__SK_UPSTREAM__ || {};
  var HIDE_MAP = META.HIDE_MAP || {};
  var PACK_FEATURES = META.PACK_FEATURES || {};
  var MODULE_FEATURES = META.MODULE_FEATURES || {};
  var DEFAULTS = META.DEFAULTS || {};
  var EFFECT_MODES = META.EFFECT_MODES || {};
  var FAB_SPECS = META.FAB_SPECS || [];
  var MIRROR_KEY = '__sk_flags';
  var STORAGE_KEY = 'sk.v2';
  var hasChromeStorage = !!(typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local && chrome.runtime && chrome.runtime.id);

  // 模块总开关兜底入口（模块内所有功能点都关闭时隐藏模块自身的悬浮入口，子功能 CSS 已覆盖其余 UI）
  var MODULE_ENTRY_HIDE = {
    wishlist: ['#swe-fab', '.swe-nav-entry'],
    family: ['#familyAnalysisPanel'],
    libview: ['.sglv-menu-wrap'],
    profile: ['.spb-fab'],
    ai: ['#sa-fab'],
    registerkey: ['#srk-root']
  };

  if (window.__SK_BRIDGE_LOADED__ && window.__SK_BRIDGE_API__) {
    try { window.__SK_BRIDGE_API__.reconcile(); } catch (e) {}
    return;
  }

  var features = {};
  // bootFeatures：本次页面加载的「启动开关基线」快照，仅随页面刷新重建。
  // reload 类功能点的启动守卫（__SK_BOOT_ON__）与 CSS 显隐读取它，保证刷新前界面稳定不撕裂、刷新后干净启停；
  // live 类功能点与 FAB 浮动入口显隐读取实时 features（isOn），立即响应。
  var bootFeatures = null;

  function normalize(map) {
    var out = {}, k;
    for (k in DEFAULTS) out[k] = DEFAULTS[k] !== false;
    if (map && typeof map === 'object') {
      for (k in map) if (Object.prototype.hasOwnProperty.call(out, k)) out[k] = map[k] !== false;
    }
    return out;
  }

  function isOn(id) {
    if (!(id in features)) return DEFAULTS[id] !== false;
    return features[id] !== false;
  }

  function bootOn(id) {
    var src = bootFeatures || features;
    if (!(id in src)) return DEFAULTS[id] !== false;
    return src[id] !== false;
  }

  function readMirror() {
    try {
      var raw = window.localStorage ? localStorage.getItem(MIRROR_KEY) : null;
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && parsed.features ? parsed.features : null;
    } catch (e) { return null; }
  }

  function buildSfState() {
    var st = {};
    for (var pack in PACK_FEATURES) {
      var list = PACK_FEATURES[pack] || [];
      var any = list.length === 0;
      for (var i = 0; i < list.length; i++) { if (isOn(list[i])) { any = true; break; } }
      st[pack] = any;
    }
    return st;
  }

  var styleEl = null;
  function applyHideCss() {
    var rules = [];
    for (var f2 in HIDE_MAP) {
      // reload 类按启动快照显隐（刷新前保持启动时外观，刷新后彻底生效）；live 类按实时开关立即显隐
      var active = EFFECT_MODES[f2] === 'reload' ? bootOn(f2) : isOn(f2);
      if (active) continue;
      var sels = HIDE_MAP[f2] || [];
      if (sels.length) rules.push(sels.join(', ') + ' { display: none !important; }');
    }
    // FAB 浮动按钮入口始终按「实时开关」立即显隐（刷新前立即隐藏/显示入口，配合 FAB Dock 即时重排）
    for (var fi = 0; fi < FAB_SPECS.length; fi++) {
      var sp = FAB_SPECS[fi];
      if (!sp || !sp.sel) continue;
      var fshow = true;
      if (sp.fids && sp.fids.length) {
        fshow = false;
        for (var fj = 0; fj < sp.fids.length; fj++) { if (isOn(sp.fids[fj])) { fshow = true; break; } }
      } else if (sp.mod) {
        var ml = MODULE_FEATURES[sp.mod] || [];
        fshow = ml.length === 0;
        for (var fk = 0; fk < ml.length; fk++) { if (isOn(ml[fk])) { fshow = true; break; } }
      }
      if (!fshow) rules.push('body ' + sp.sel + ' { display: none !important; pointer-events: none !important; }');
    }
    // 模块全部功能点关闭时，额外隐藏该模块自身悬浮入口（非任何单一子功能专属）
    for (var mod in MODULE_ENTRY_HIDE) {
      var mlist = MODULE_FEATURES[mod] || [];
      var anyOn = false;
      for (var i = 0; i < mlist.length; i++) { if (isOn(mlist[i])) { anyOn = true; break; } }
      if (!anyOn) rules.push(MODULE_ENTRY_HIDE[mod].join(', ') + ' { display: none !important; }');
    }
    try {
      var root = document.head || document.documentElement;
      if (!root) return;
      styleEl = document.getElementById('__sk_off_style');
      if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = '__sk_off_style';
        root.appendChild(styleEl);
      }
      var css = rules.join('\n');
      if (styleEl.textContent !== css) styleEl.textContent = css;
    } catch (e) { /* documentElement 尚未就绪时下一轮再写 */ }
  }

  function applyState(nextFeatures, fromRemote) {
    features = normalize(nextFeatures);
    if (!bootFeatures) bootFeatures = normalize(features);
    window.__SK_FLAGS__ = features;
    window.__SK_BOOT_FLAGS__ = bootFeatures;
    var st = buildSfState();
    window.__SF_STATE__ = st;
    window.__SK_ON__ = isOn;
    window.__SK_BOOT_ON__ = bootOn;
    applyHideCss();
    try {
      if (window.localStorage) {
        localStorage.setItem(MIRROR_KEY, JSON.stringify({ v: '2.20.0', at: Date.now(), features: features }));
        localStorage.setItem('__sf_state_cache', JSON.stringify(st));
      }
    } catch (e) { /* 无痕/配额限制忽略 */ }

    try { document.dispatchEvent(new CustomEvent('__sk_flags_changed', { detail: { features: features } })); } catch (e2) {}
    if (hasChromeStorage && !fromRemote) {
      try { window.postMessage({ __skBridge: 1, dir: 'to-main', payload: JSON.stringify(features) }, '*'); } catch (e3) {}
    }
  }

  function reconcile() {
    var fromLs = readMirror();
    applyState(fromLs || features, true);
  }

  window.__SK_BRIDGE_LOADED__ = true;
  window.__SK_ON__ = isOn;
  window.__SK_BOOT_ON__ = bootOn;
  window.__SK_CHAINS__ = window.__SK_CHAINS__ || {};
  window.__SK_BRIDGE_API__ = {
    apply: applyState,
    reconcile: reconcile,
    isOn: isOn,
    isBootOn: bootOn,
    get features() { return features; },
    get bootFeatures() { return bootFeatures; },
    isIsolated: hasChromeStorage,
  };

  // 初始：先用 localStorage 镜像（同步零延迟），无镜像则按默认开启
  applyState(readMirror() || DEFAULTS, true);

  window.addEventListener('message', function (ev) {
    if (ev.source !== window) return;
    var d = ev.data;
    if (!d || d.__skBridge !== 1 || d.dir !== 'to-main') return;
    if (hasChromeStorage) return; // ISOLATED 由 chrome.storage 驱动，忽略自己发出的广播
    try { applyState(d.payload ? JSON.parse(d.payload) : (readMirror() || features), true); } catch (e) { reconcile(); }
  });

  if (hasChromeStorage) {
    // 异步向 chrome.storage.local 对齐（权威源 sk.v2）；
    // 首次权威值返回时若与初始镜像存在差异（如镜像尚未落盘），以权威值刷新一次启动基线后再冻结
    var firstStorageSync = true;
    try {
      chrome.storage.local.get([STORAGE_KEY], function (res) {
        void chrome.runtime.lastError;
        var st = res && res[STORAGE_KEY];
        if (st && st.features) {
          if (firstStorageSync) { bootFeatures = normalize(st.features); firstStorageSync = false; }
          applyState(st.features, true);
        } else { firstStorageSync = false; }
      });
    } catch (e) {}

    try {
      chrome.storage.onChanged.addListener(function (changes, areaName) {
        if (areaName !== 'local' || !changes || !changes[STORAGE_KEY]) return;
        var nv = changes[STORAGE_KEY].newValue;
        if (nv && nv.features) applyState(nv.features, false);
      });
    } catch (e2) {}

    try {
      chrome.runtime.onMessage.addListener(function (msg, _sender, sendResponse) {
        if (!msg || typeof msg.type !== 'string') return undefined;
        if (msg.type === 'SK_BRIDGE_GET_STATUS') {
          var loaded = [];
          try { loaded = Object.keys(window.__SK_CHAINS__ || {}); } catch (e) {}
          sendResponse({ ok: true, loadedChains: loaded, features: features });
          return true; // 同步调用 sendResponse 后保持通道约定，兼容浏览器实现
        }
        if (msg.type === 'SK_BRIDGE_SYNC_NOW') {
          try {
            chrome.storage.local.get([STORAGE_KEY], function (res) {
              void chrome.runtime.lastError;
              var st = res && res[STORAGE_KEY];
              if (st && st.features) applyState(st.features, true);
              sendResponse({ ok: true, synced: true });
            });
            return true; // 异步响应
          } catch (e) { sendResponse({ ok: false }); return true; }
        }
        return undefined;
      });
    } catch (e3) {}
  }
})();
