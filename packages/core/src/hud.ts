// Read-only Shadow DOM status HUD pill and panel (doc and timers injected by engine).
import { TOPICS, type Bus } from './bus.ts';
import { isReloadFeature } from './effect-policy.ts';
import type { FlagsInstance } from './flags.ts';
import type { GateInstance } from './gate.ts';
import type { FeatureRuntimeState, Registry } from './types.ts';

export function hudModel({
  registry,
  flags,
  gate,
  pageId,
  t,
  featureIds,
  pendingIds,
}: {
  registry: Registry;
  flags: FlagsInstance;
  gate: GateInstance;
  pageId?: string | null;
  t: (k: string, vars?: Record<string, unknown>) => string;
  featureIds?: string[];
  pendingIds?: string[];
}) {
  const pSet = Array.isArray(pendingIds) ? new Set(pendingIds) : null;
  let c: {
    enabled: number;
    loaded: number;
    armed: number;
    error: number;
    timeout: number;
    off: number;
    total: number;
    features: { id: string; on: boolean; state: FeatureRuntimeState; error: string }[];
  };

  if (Array.isArray(featureIds)) {
    const set = new Set(featureIds);
    const ids = registry.features.filter((f) => set.has(f.id)).map((f) => f.id);
    c = { enabled: 0, loaded: 0, armed: 0, error: 0, timeout: 0, off: 0, total: ids.length, features: [] };
    for (const id of ids) {
      const on = flags.isOn(id);
      const rawState = gate.stateOf(id);
      const baseState: FeatureRuntimeState = on ? (rawState === 'off' ? 'armed' : rawState) : 'off';
      const st: FeatureRuntimeState = pSet && pSet.has(id) ? 'pending' : baseState;
      if (on) c.enabled += 1; else c.off += 1;
      if (st === 'loaded') c.loaded += 1;
      else if (st === 'armed') c.armed += 1;
      else if (st === 'error') c.error += 1;
      else if (st === 'timeout') c.timeout += 1;
      c.features.push({ id, on, state: st, error: '' });
    }
  } else {
    c = gate.counts(pageId);
    if (pSet) {
      for (const x of c.features) {
        if (!pSet.has(x.id)) continue;
        if (x.state === 'loaded') c.loaded -= 1;
        x.state = 'pending';
      }
    }
  }

  let pending = 0;
  const rows = c.features.map((x) => {
    const f = registry.features.find((r) => r.id === x.id);
    if (x.state === 'pending') pending += 1;
    return {
      id: x.id,
      module: f?.module || '',
      name: f?.name || x.id,
      desc: f?.desc || '',
      on: x.on,
      state: x.state,
      error: x.error,
      reload: isReloadFeature(x.id),
      stateLabel: t(`ui.state.${x.state || 'off'}`),
    };
  });

  const visible = c.enabled > 0 || pending > 0;
  const pillText = t('ui.hud.pill', { n: c.enabled });
  const subText = pending > 0 ? t('ui.hud.pendingSub', { n: pending }) : t('ui.hud.loaded', { n: c.loaded });
  return { ...c, pending, rows, visible, pillText, subText };
}

const SHADOW_CSS = `
:host { all: initial; }
.wrap { position: fixed; right: var(--sk-fab-right, 18px); bottom: var(--sk-fab-bottom, 18px); z-index: 2147483000; font: 12px/1.45 -apple-system, "Segoe UI", "Microsoft YaHei", sans-serif; color: var(--sk-text, #d5dbe3); transition: bottom .22s cubic-bezier(.2,.8,.2,1); }
.wrap[hidden] { display: none; }
.wrap.dim { opacity: .18; }
.pill { display: inline-flex; align-items: center; gap: 8px; height: 32px; padding: 0 13px;
  border: 1px solid rgba(103,232,249,.28); border-radius: 999px;
  background: linear-gradient(180deg, rgba(24,32,43,.96), rgba(15,23,42,.96));
  box-shadow: 0 8px 24px rgba(0,0,0,.45), 0 0 0 1px rgba(103,232,249,.06) inset;
  backdrop-filter: blur(8px); cursor: pointer; color: #e2e8f0; font: inherit; transition: border-color .15s, transform .15s; }
.pill:hover { border-color: rgba(103,232,249,.65); transform: translateY(-1px); }
.wrap.pending .pill { border-color: rgba(251,191,36,.68); box-shadow: 0 8px 24px rgba(0,0,0,.45), 0 0 14px rgba(245,158,11,.2); }
.dot { width: 7px; height: 7px; border-radius: 50%; background: linear-gradient(135deg, #67e8f9, #0ea5e9); box-shadow: 0 0 8px rgba(103,232,249,.65); }
.wrap.pending .dot { background: #fbbf24; box-shadow: 0 0 8px rgba(251,191,36,.85); }
.txt { font-weight: 600; letter-spacing: .2px; color: #f1f5f9; white-space: nowrap; }
.sub { color: #67e8f9; font-size: 11px; padding-left: 8px; border-left: 1px solid rgba(255,255,255,.12); white-space: nowrap; font-weight: 500; }
.wrap.pending .sub { color: #fcd34d; }
.panel { position: absolute; right: 0; bottom: 40px; width: 356px; max-height: 66vh; display: flex; flex-direction: column; overflow: hidden;
  background: rgba(15,23,42,.97); border: 1px solid rgba(103,232,249,.2); border-radius: 12px;
  box-shadow: 0 24px 64px rgba(0,0,0,.6); backdrop-filter: blur(12px); }
.panel[hidden] { display: none; }
.head { display: flex; align-items: center; justify-content: space-between; padding: 11px 14px; border-bottom: 1px solid rgba(255,255,255,.07); }
.head b { font-weight: 700; font-size: 13px; color: #f1f5f9; letter-spacing: .3px; }
.head button { background: rgba(103,232,249,.1); border: 1px solid rgba(103,232,249,.28); border-radius: 6px; color: #67e8f9; cursor: pointer; padding: 3px 11px; font: inherit; font-size: 11px; transition: background .15s; }
.head button:hover { background: rgba(103,232,249,.22); color: #fff; }
.list { overflow: auto; padding: 5px 6px; max-height: 320px; }
.list::-webkit-scrollbar { width: 6px; }
.list::-webkit-scrollbar-thumb { background: rgba(255,255,255,.15); border-radius: 6px; }
.row { display: flex; align-items: center; gap: 8px; padding: 7px 8px; border-radius: 6px; min-height: 32px; cursor: default; }
.row:hover { background: rgba(255,255,255,.04); }
.info { flex: 1; min-width: 0; display: flex; align-items: center; gap: 6px; }
.name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #e2e8f0; font-size: 12px; }
.row:not(.is-on) .name { color: #7f8b9b; }
.tag-r { flex: none; font-size: 10px; line-height: 1; padding: 3px 5px; border-radius: 4px; color: #fcd34d; background: rgba(245,158,11,.12); border: 1px solid rgba(245,158,11,.26); }
.st { display: inline-flex; align-items: center; gap: 4px; font-size: 10.5px; color: #7f8b9b; flex: none; white-space: nowrap; }
.st::before { content: ''; width: 5px; height: 5px; border-radius: 50%; background: currentColor; }
.st.loaded { color: #34d399; }
.st.armed { color: #fbbf24; }
.st.pending { color: #fbbf24; }
.st.error, .st.timeout { color: #f87171; }
.empty { padding: 18px; text-align: center; color: #7f8b9b; }
.foot { padding: 9px 12px 11px; border-top: 1px solid rgba(255,255,255,.06); display: flex; flex-direction: column; gap: 8px; }
.hint { font-size: 10.5px; color: #94a3b8; line-height: 1.4; }
.hint.warn { color: #fcd34d; }
.actions { display: flex; gap: 8px; }
.btn { flex: 1; height: 28px; border-radius: 7px; font-size: 11.5px; font-weight: 600; cursor: pointer; font-family: inherit; }
.btn-ghost { background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.12); color: #cbd5e1; }
.btn-ghost:hover { background: rgba(103,232,249,.12); border-color: rgba(103,232,249,.35); color: #fff; }
.btn-pri { background: linear-gradient(135deg, #f59e0b, #d97706); border: 1px solid rgba(251,191,36,.6); color: #1c1204; box-shadow: 0 4px 14px rgba(245,158,11,.25); }
.btn-pri:hover { filter: brightness(1.08); }
`;

export function createHud({
  doc,
  registry,
  flags,
  gate,
  t,
  bus,
  pageId,
  onOpenSettings,
  onReloadPage,
  getPendingIds,
  timers = globalThis as any,
  getScopeIds,
}: {
  doc?: any;
  registry: Registry;
  flags: FlagsInstance;
  gate: GateInstance;
  t: (k: string, vars?: Record<string, unknown>) => string;
  bus?: Bus | null;
  pageId?: string | null;
  onOpenSettings?: () => void;
  onReloadPage?: () => void;
  getPendingIds?: () => string[];
  timers?: any;
  getScopeIds?: () => string[];
}) {
  if (!doc || !doc.body) {
    return {
      mount() { return false; },
      refresh() {},
      destroy() {},
      show(_on: boolean) {},
      get mounted() { return false; },
      get open() { return false; },
    };
  }

  let host: any = null;
  let wrap: any = null;
  let pill: any = null;
  let pillText: any = null;
  let subText: any = null;
  let panel: any = null;
  let list: any = null;
  let hint: any = null;
  let setBtn: any = null;
  let reloadBtn: any = null;
  let open = false;
  let destroyed = false;
  let timer: any = null;

  function el(tag: string, cls?: string, text?: string) {
    const n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function modelNow() {
    return hudModel({
      registry,
      flags,
      gate,
      pageId,
      t,
      featureIds: typeof getScopeIds === 'function' ? getScopeIds() : undefined,
      pendingIds: typeof getPendingIds === 'function' ? getPendingIds() : undefined,
    });
  }

  function onKey(e: any) {
    if (e.altKey && e.shiftKey && (e.key === 'S' || e.key === 's')) {
      if (!wrap) return;
      wrap.hidden = !wrap.hidden;
      if (!wrap.hidden) refresh();
    }
  }

  function build() {
    host = doc.createElement('div');
    host.id = 'sk-hud';
    const shadow = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    const style = el('style'); style.textContent = SHADOW_CSS; shadow.appendChild(style);
    wrap = el('div', 'wrap');
    pill = el('button', 'pill'); pill.id = 'sk-hud-pill'; pill.type = 'button'; pill.title = 'Alt+Shift+S';
    pill.appendChild(el('span', 'dot'));
    pillText = el('span', 'txt'); pill.appendChild(pillText);
    subText = el('span', 'sub'); pill.appendChild(subText);
    pill.addEventListener('click', () => { open = !open; panel.hidden = !open; if (open) renderPanel(); });
    panel = el('div', 'panel'); panel.id = 'sk-hud-panel'; panel.hidden = true;
    const head = el('div', 'head');
    head.appendChild(el('b', '', 'SteamPlus'));
    const setBtnEl = el('button', 'head-set'); setBtn = setBtnEl; setBtnEl.type = 'button';
    setBtnEl.textContent = t('ui.hud.openSettings');
    setBtnEl.addEventListener('click', () => { if (typeof onOpenSettings === 'function') onOpenSettings(); });
    head.appendChild(setBtnEl);
    panel.appendChild(head);
    list = el('div', 'list'); panel.appendChild(list);
    const foot = el('div', 'foot');
    hint = el('div', 'hint', '');
    const actions = el('div', 'actions');
    const btnSet = el('button', 'btn btn-ghost', t('ui.hud.settingsCenter')); btnSet.type = 'button';
    btnSet.addEventListener('click', () => { if (typeof onOpenSettings === 'function') onOpenSettings(); });
    reloadBtn = el('button', 'btn btn-ghost', t('ui.hud.refreshPage')); reloadBtn.type = 'button';
    reloadBtn.addEventListener('click', () => { if (typeof onReloadPage === 'function') onReloadPage(); });
    actions.appendChild(btnSet); actions.appendChild(reloadBtn);
    foot.appendChild(hint); foot.appendChild(actions);
    panel.appendChild(foot);
    wrap.appendChild(panel); wrap.appendChild(pill); shadow.appendChild(wrap);
    doc.body.appendChild(host);
    doc.addEventListener('keydown', onKey, true);
    return true;
  }

  function renderPanel() {
    if (!list) return;
    const m = modelNow();
    while (list.firstChild) list.removeChild(list.firstChild);
    if (!m.rows.length) list.appendChild(el('div', 'empty', t('ui.hud.empty')));
    for (const r of m.rows) {
      const row = el('div', `row${r.on ? ' is-on' : ''}`);
      row.dataset.id = r.id;
      row.dataset.state = r.state;
      const info = el('div', 'info');
      const nameNode = el('span', 'name', r.name);
      nameNode.title = r.desc || r.name;
      info.appendChild(nameNode);
      if (r.reload) {
        const tag = el('span', 'tag-r', t('ui.eff.reloadShort'));
        tag.title = t('ui.eff.reloadTip');
        info.appendChild(tag);
      }
      const st = el('span', `st ${r.state}`, (r.on || r.state === 'pending') ? r.stateLabel : '');
      row.appendChild(info);
      if (r.on || r.state === 'pending') row.appendChild(st);
      list.appendChild(row);
    }
  }

  function refresh() {
    if (destroyed || !wrap) return;
    const m = modelNow();
    wrap.hidden = !m.visible;
    if (wrap.classList && typeof wrap.classList.toggle === 'function') {
      wrap.classList.toggle('pending', m.pending > 0);
      wrap.classList.toggle('dim', Boolean(doc.fullscreenElement));
    }
    if (!m.visible) { open = false; if (panel) panel.hidden = true; return; }
    if (pillText) pillText.textContent = m.pillText;
    if (subText) subText.textContent = m.subText;
    if (setBtn) setBtn.textContent = t('ui.hud.openSettings');
    if (hint) {
      hint.textContent = m.pending > 0 ? t('ui.hud.pendingHint', { n: m.pending }) : t('ui.hud.manageHint');
      hint.className = m.pending > 0 ? 'hint warn' : 'hint';
    }
    if (reloadBtn) {
      reloadBtn.textContent = m.pending > 0 ? t('ui.hud.reloadPending', { n: m.pending }) : t('ui.hud.refreshPage');
      reloadBtn.className = m.pending > 0 ? 'btn btn-pri' : 'btn btn-ghost';
    }
    if (open) renderPanel();
  }

  function mount(): boolean { if (destroyed || host) return Boolean(host); build(); refresh(); return true; }
  function destroy() {
    destroyed = true;
    if (timer) timers.clearInterval(timer);
    if (host && host.parentNode) host.parentNode.removeChild(host);
    if (doc.removeEventListener) doc.removeEventListener('keydown', onKey, true);
    host = null; wrap = null;
  }
  function show(on: boolean) { if (wrap) { wrap.hidden = !on; if (on) refresh(); } }

  if (bus) {
    bus.on(TOPICS.FLAGS_CHANGED, refresh, 'hud');
    bus.on(TOPICS.FEATURE_STATE, refresh, 'hud');
  }
  if (timers && typeof timers.setInterval === 'function') {
    timer = timers.setInterval(() => { gate.tick(); refresh(); }, 10000);
    if (timer && typeof timer.unref === 'function') timer.unref();
  }

  return { mount, refresh, destroy, show, get mounted() { return Boolean(host); }, get open() { return open; } };
}
