// FAB Dock：右下角浮动入口动态编排器（运行在内核 bundle 中，直接操作共享 DOM）。
// 职责：
//  1. 按实时功能点开关判定入口显隐（开关一拨立即显示/隐藏浮动按钮，不等刷新）；
//  2. 对当前真实可见的 fixed 浮动按钮自下而上分配紧凑槽位（右对齐对齐 HUD，间距 10px），
//     关闭或隐藏任意按钮后，上方剩余按钮自动平滑下移补位，消除固定 bottom 带来的空洞与互相遮挡；
//  3. 通过 MutationObserver / scroll / 开关变更事件自动重算，且不修改上游 transition 之外的属性。

export function createFabDock({ doc, win = globalThis, specs = [], moduleFeatures = {}, getOn, hudHostId = 'sk-hud' } = {}) {
  let offStyle = null, posStyle = null, timer = null, running = false, destroyed = false, lastSig = '';
  let snapshot = { entries: [] };

  const on = (fid) => (typeof getOn === 'function' ? !!getOn(fid) : true);

  function shouldShow(spec) {
    if (Array.isArray(spec.fids) && spec.fids.length) return spec.fids.some((fid) => on(fid));
    if (spec.mod) {
      const ids = moduleFeatures[spec.mod] || [];
      return ids.length ? ids.some((fid) => on(fid)) : true;
    }
    return true;
  }

  function ensureStyles() {
    if (!offStyle) {
      offStyle = doc.createElement('style');
      offStyle.id = 'sk-fab-dock-off';
      (doc.head || doc.documentElement).appendChild(offStyle);
    }
    if (!posStyle) {
      posStyle = doc.createElement('style');
      posStyle.id = 'sk-fab-dock-pos';
      (doc.head || doc.documentElement).appendChild(posStyle);
    }
  }

  // 判断脚本自身是否把该元素设为可见（此时 Dock 隐藏规则只对 shouldShow=false 生效，不会干扰 shouldShow=true 的判断）
  function domVisible(el) {
    if (!el || !el.isConnected) return false;
    try {
      const cs = win.getComputedStyle(el);
      if (cs.position !== 'fixed') return false;
      if (cs.display === 'none' || cs.visibility === 'hidden') return false;
      if (parseFloat(cs.opacity || '1') <= 0.05) return false;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return false;
      if (r.right <= 4 || r.left >= (win.innerWidth || 1920) - 4) return false; // 已滑出屏幕右缘的隐藏抽屉不占用槽位
      return true;
    } catch (_) { return false; }
  }

  function hudHeight() {
    const h = doc.getElementById(hudHostId);
    if (!h || !h.isConnected) return 0;
    const root = h.shadowRoot || h;
    const wrap = root.querySelector ? root.querySelector('.wrap') : null;
    if (wrap && wrap.hidden) return 0;
    if (h.style && h.style.display === 'none') return 0;
    const pill = root.querySelector ? root.querySelector('.pill') : null;
    const height = pill ? pill.getBoundingClientRect().height : 32;
    return height > 0 ? height : 32;
  }

  function runLayout() {
    if (destroyed || !doc || !doc.documentElement) return snapshot;
    ensureStyles();
    const hideSels = [];
    const entries = [];
    const managed = [];

    for (const spec of specs) {
      if (!spec || !spec.sel) continue;
      const show = shouldShow(spec);
      if (!show) hideSels.push(spec.sel);
      const els = Array.from(doc.querySelectorAll(spec.sel) || []);
      for (const el of els) managed.push({ spec, el, show });
    }

    // 显隐样式：仅对关闭入口输出 display:none，高特异性压过上游单 ID 规则；
    // 兼容规则：徽章卡片 v1.35 自带的底部快捷键提示条与右下角 Toast 通知左移，避让右下角 HUD 胶囊与 FAB 栈
    const compatCss = 'body .sbc-kbd-hint { right: 196px !important; } body .sbc-toast { right: 186px !important; }';
    const offCss = (hideSels.length
      ? `${hideSels.map((s) => `body ${s}`).join(', ')} { display: none !important; pointer-events: none !important; }`
      : '') + compatCss;
    if (offStyle.textContent !== offCss) offStyle.textContent = offCss;

    // 栈成员收集与排序
    const stackItems = [];
    const nonStackEntries = [];
    for (const m of managed) {
      if (!m.spec.stack) {
        nonStackEntries.push({ key: m.spec.key, sel: m.spec.sel, shownBySwitch: m.show, domVisible: m.show && m.el.isConnected && m.el.getClientRects().length > 0 });
        continue;
      }
      if (!m.show) {
        if (m.el.getAttribute('data-sk-dock-pos') === '1') m.el.removeAttribute('data-sk-dock-pos');
        entries.push({ key: m.spec.key, sel: m.spec.sel, shownBySwitch: false, domVisible: false, bottom: null });
        continue;
      }
      if (!domVisible(m.el)) {
        if (m.el.getAttribute('data-sk-dock-pos') === '1') m.el.removeAttribute('data-sk-dock-pos');
        continue; // 上游自身隐藏的按钮不占槽位
      }
      stackItems.push(m);
    }
    stackItems.sort((a, b) => (a.spec.order || 0) - (b.spec.order || 0));

    // 槽位分配：底部 16px 起，HUD 在最下方，FAB 依次向上紧凑堆叠
    const baseBottom = 16, rightPx = 18, gap = 10;
    let cursor = baseBottom;
    const hh = hudHeight();
    const hudHost = doc.getElementById(hudHostId);
    if (hh > 0) {
      if (hudHost && hudHost.style) hudHost.style.setProperty('--sk-fab-bottom', `${cursor}px`);
      cursor += hh + gap;
    } else if (hudHost && hudHost.style) {
      hudHost.style.setProperty('--sk-fab-bottom', `${baseBottom}px`);
    }

    const posRules = [];
    for (const m of stackItems) {
      const bottom = Math.round(cursor);
      const r = m.el.getBoundingClientRect();
      posRules.push(`body ${m.spec.sel}[data-sk-dock-pos="1"] { bottom: ${bottom}px !important; right: ${rightPx}px !important; top: auto !important; transition-property: background, transform, border-color, opacity, color, box-shadow, bottom !important; transition-duration: .2s !important; }`);
      if (m.el.getAttribute('data-sk-dock-pos') !== '1') m.el.setAttribute('data-sk-dock-pos', '1');
      entries.push({ key: m.spec.key, sel: m.spec.sel, shownBySwitch: true, domVisible: true, bottom, top: Math.round(r.top), height: Math.round(r.height) });
      cursor += (r.height > 0 ? r.height : 50) + gap;
    }

    const posCss = posRules.join('\n');
    if (posStyle.textContent !== posCss) posStyle.textContent = posCss;
    snapshot = { entries: entries.concat(nonStackEntries), bottomCursor: Math.round(cursor), computedAt: Date.now() };
    lastSig = sigOfDom(managed);
    return snapshot;
  }

  // 当前受管元素的开关/可见性/几何签名（用于判断上游是否自行改了显隐）
  function sigOfDom(managed) {
    const parts = [];
    for (const m of managed) {
      parts.push(`${m.spec.key}:${m.show ? 1 : 0}`);
      if (m.el && m.el.isConnected) {
        try {
          const cs = win.getComputedStyle(m.el);
          const r = m.el.getBoundingClientRect();
          parts.push(`${cs.display}/${cs.visibility}/${Math.round(cs.opacity * 100)}/${Math.round(r.top)}`);
        } catch (_) { /* ignore */ }
      }
    }
    return parts.join('|');
  }

  function schedule(delay = 40) {
    if (destroyed || running) return;
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      if (destroyed) return;
      running = true;
      try { runLayout(); } finally { running = false; }
    }, delay);
  }

  const mo = typeof MutationObserver === 'function' ? new MutationObserver((records) => {
    for (const r of records) {
      const t = r.target;
      if (!t || !t.closest) continue;
      if (t.id === 'sk-fab-dock-off' || t.id === 'sk-fab-dock-pos' || t.id === hudHostId || (t.closest && t.closest(`#${hudHostId}, #sk-reload-toast`))) continue;
      schedule(50);
      return;
    }
  }) : null;

  let scrollLast = 0;
  function onScroll() {
    const now = Date.now();
    if (now - scrollLast > 120) { scrollLast = now; schedule(30); }
  }
  function onFlags() { schedule(20); }
  function onMsg(e) { if (e && e.data && e.data.__skBridge) schedule(40); }

  function start() {
    if (destroyed) return;
    ensureStyles();
    runLayout();
    if (mo && doc.documentElement) {
      mo.observe(doc.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
    }
    doc.addEventListener('__sk_flags_changed', onFlags);
    win.addEventListener('message', onMsg);
    win.addEventListener('scroll', onScroll, { passive: true });
    win.addEventListener('resize', onFlags);
  }

  function stop() {
    destroyed = true;
    if (timer) { clearTimeout(timer); timer = null; }
    if (mo) mo.disconnect();
    doc.removeEventListener('__sk_flags_changed', onFlags);
    win.removeEventListener('message', onMsg);
    win.removeEventListener('scroll', onScroll);
    win.removeEventListener('resize', onFlags);
  }

  win.__SK_FAB_DOCK__ = { layout: runLayout, start, stop, get snapshot() { return snapshot; }, specs };
  return { start, stop, layout: runLayout, get snapshot() { return snapshot; } };
}
