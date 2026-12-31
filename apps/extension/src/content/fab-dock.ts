// Lower-right floating action button dock stacking visible upstream buttons above the HUD pill.
import type { FabSpec } from '@steamplus/core';

export function createFabDock({
  doc,
  win = globalThis as any,
  specs = [],
  moduleFeatures = {},
  getOn,
  hudHostId = 'sk-hud',
}: {
  doc?: any;
  win?: any;
  specs?: readonly FabSpec[];
  moduleFeatures?: Record<string, string[]>;
  getOn?: (featureId: string) => boolean;
  hudHostId?: string;
} = {}) {
  let offStyle: any = null;
  let posStyle: any = null;
  let timer: any = null;
  let running = false;
  let destroyed = false;
  let snapshot: { entries: any[]; bottomCursor?: number; computedAt?: number } = { entries: [] };

  const on = (fid: string) => (typeof getOn === 'function' ? Boolean(getOn(fid)) : true);

  function shouldShow(spec: FabSpec): boolean {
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

  function domVisible(el: any): boolean {
    if (!el || !el.isConnected) return false;
    try {
      const cs = win.getComputedStyle(el);
      if (cs.position !== 'fixed') return false;
      if (cs.display === 'none' || cs.visibility === 'hidden') return false;
      if (parseFloat(cs.opacity || '1') <= 0.05) return false;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return false;
      if (r.right <= 4 || r.left >= (win.innerWidth || 1920) - 4) return false;
      return true;
    } catch (_) { return false; }
  }

  function hudHeight(): number {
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
    const hideSels: string[] = [];
    const entries: any[] = [];
    const managed: { spec: FabSpec; el: any; show: boolean }[] = [];

    for (const spec of specs) {
      if (!spec || !spec.sel) continue;
      const show = shouldShow(spec);
      if (!show) hideSels.push(spec.sel);
      const els = Array.from(doc.querySelectorAll(spec.sel) || []);
      for (const el of els) managed.push({ spec, el, show });
    }

    const compatCss = 'body .sbc-kbd-hint { right: 196px !important; } body .sbc-toast { right: 186px !important; }';
    const offCss = (hideSels.length
      ? `${hideSels.map((s) => `body ${s}`).join(', ')} { display: none !important; pointer-events: none !important; }`
      : '') + compatCss;
    if (offStyle.textContent !== offCss) offStyle.textContent = offCss;

    const stackItems: { spec: FabSpec; el: any; show: boolean }[] = [];
    const nonStackEntries: any[] = [];
    for (const m of managed) {
      if (!m.spec.stack) {
        nonStackEntries.push({
          key: m.spec.key,
          sel: m.spec.sel,
          shownBySwitch: m.show,
          domVisible: m.show && m.el.isConnected && m.el.getClientRects().length > 0,
        });
        continue;
      }
      if (!m.show) {
        if (m.el.getAttribute('data-sk-dock-pos') === '1') m.el.removeAttribute('data-sk-dock-pos');
        entries.push({ key: m.spec.key, sel: m.spec.sel, shownBySwitch: false, domVisible: false, bottom: null });
        continue;
      }
      if (!domVisible(m.el)) {
        if (m.el.getAttribute('data-sk-dock-pos') === '1') m.el.removeAttribute('data-sk-dock-pos');
        continue;
      }
      stackItems.push(m);
    }
    stackItems.sort((a, b) => (a.spec.order || 0) - (b.spec.order || 0));

    const baseBottom = 16;
    const rightPx = 18;
    const gap = 10;
    let cursor = baseBottom;
    const hh = hudHeight();
    const hudHost = doc.getElementById(hudHostId);
    if (hh > 0) {
      if (hudHost && hudHost.style) hudHost.style.setProperty('--sk-fab-bottom', `${cursor}px`);
      cursor += hh + gap;
    } else if (hudHost && hudHost.style) {
      hudHost.style.setProperty('--sk-fab-bottom', `${baseBottom}px`);
    }

    const posRules: string[] = [];
    for (const m of stackItems) {
      const bottom = Math.round(cursor);
      const r = m.el.getBoundingClientRect();
      posRules.push(`body ${m.spec.sel}[data-sk-dock-pos="1"] { bottom: ${bottom}px !important; right: ${rightPx}px !important; top: auto !important; transition-property: background, transform, border-color, opacity, color, box-shadow, bottom !important; transition-duration: .2s !important; }`);
      if (m.el.getAttribute('data-sk-dock-pos') !== '1') m.el.setAttribute('data-sk-dock-pos', '1');
      entries.push({
        key: m.spec.key,
        sel: m.spec.sel,
        shownBySwitch: true,
        domVisible: true,
        bottom,
        top: Math.round(r.top),
        height: Math.round(r.height),
      });
      cursor += (r.height > 0 ? r.height : 50) + gap;
    }

    const posCss = posRules.join('\n');
    if (posStyle.textContent !== posCss) posStyle.textContent = posCss;
    snapshot = { entries: entries.concat(nonStackEntries), bottomCursor: Math.round(cursor), computedAt: Date.now() };
    return snapshot;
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
      const t: any = r.target;
      if (!t || !t.closest) continue;
      if (t.id === 'sk-fab-dock-off' || t.id === 'sk-fab-dock-pos' || t.id === hudHostId || t.closest(`#${hudHostId}, #sk-reload-toast`)) continue;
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
  function onMsg(e: any) { if (e && e.data && e.data.__skBridge) schedule(40); }

  function start() {
    if (destroyed) return;
    ensureStyles();
    runLayout();
    if (mo && doc.documentElement) {
      mo.observe(doc.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
    }
    doc.addEventListener('__sk_flags_changed', onFlags);
    if (win.addEventListener) {
      win.addEventListener('message', onMsg);
      win.addEventListener('scroll', onScroll, { passive: true });
      win.addEventListener('resize', onFlags);
    }
  }

  function stop() {
    destroyed = true;
    if (timer) { clearTimeout(timer); timer = null; }
    if (mo) mo.disconnect();
    doc.removeEventListener('__sk_flags_changed', onFlags);
    if (win.removeEventListener) {
      win.removeEventListener('message', onMsg);
      win.removeEventListener('scroll', onScroll);
      win.removeEventListener('resize', onFlags);
    }
  }

  win.__SK_FAB_DOCK__ = { layout: runLayout, start, stop, get snapshot() { return snapshot; }, specs };
  return { start, stop, layout: runLayout, get snapshot() { return snapshot; } };
}
