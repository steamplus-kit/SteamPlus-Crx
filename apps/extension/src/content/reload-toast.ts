// Shadow DOM in-page reload prompt card shown when reload-policy features differ from startup snapshot.

const CSS = `
:host { all: initial; }
.wrap { position: fixed; top: 74px; right: 20px; z-index: 2147483200; font: 12px/1.5 "Segoe UI", "Microsoft YaHei", system-ui, sans-serif; }
.wrap[hidden] { display: none; }
.card { width: 326px; border-radius: 14px; padding: 14px 15px 13px; color: #e2e8f0;
  background: linear-gradient(180deg, rgba(20,28,46,.97), rgba(13,20,35,.97));
  border: 1px solid rgba(251,191,36,.45);
  box-shadow: 0 18px 46px rgba(0,0,0,.52), 0 0 20px rgba(245,158,11,.14);
  backdrop-filter: blur(14px); animation: skIn .22s cubic-bezier(.2,.8,.2,1); }
@keyframes skIn { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
.head { display: flex; align-items: center; gap: 9px; margin-bottom: 8px; }
.icon { width: 28px; height: 28px; border-radius: 8px; display: flex; align-items: center; justify-content: center;
  background: rgba(245,158,11,.15); color: #fbbf24; border: 1px solid rgba(251,191,36,.3); flex: none; }
.icon svg { width: 16px; height: 16px; }
.ttl { flex: 1; font-size: 13px; font-weight: 700; color: #fef3c7; letter-spacing: .2px; }
.close { border: 0; background: transparent; color: #94a3b8; font-size: 16px; cursor: pointer; padding: 0 4px; line-height: 1; }
.close:hover { color: #fff; }
.body { font-size: 12px; color: #cbd5e1; margin-bottom: 6px; }
.items { margin: 0 0 12px; padding: 8px 10px; border-radius: 8px; background: rgba(245,158,11,.07); border: 1px solid rgba(245,158,11,.14); }
.it { font-size: 11.5px; color: #fde68a; display: flex; align-items: center; gap: 6px; padding: 2px 0; }
.it .k { color: #fbbf24; font-weight: 600; flex: none; }
.it .n { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.more { font-size: 11px; color: #94a3b8; padding-top: 2px; }
.actions { display: flex; gap: 8px; }
.btn { height: 32px; border-radius: 8px; font-size: 12px; font-weight: 600; cursor: pointer; font-family: inherit; }
.btn-later { width: 76px; flex: none; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.13); color: #cbd5e1; }
.btn-later:hover { background: rgba(255,255,255,.1); color: #fff; }
.btn-reload { flex: 1; background: linear-gradient(135deg, #f59e0b, #d97706); border: 1px solid rgba(251,191,36,.6); color: #1c1204;
  box-shadow: 0 4px 14px rgba(245,158,11,.28); display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
.btn-reload:hover { filter: brightness(1.07); }
.btn-reload svg { width: 14px; height: 14px; }
.mini { display: inline-flex; align-items: center; gap: 7px; height: 30px; padding: 0 12px; border-radius: 999px; cursor: pointer;
  background: rgba(20,28,46,.95); border: 1px solid rgba(251,191,36,.5); color: #fcd34d; font-size: 11.5px; font-weight: 600;
  box-shadow: 0 8px 24px rgba(0,0,0,.4); }
.mini[hidden] { display: none; }
`;

const REFRESH_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>';

export interface ReloadToastItem {
  id: string;
  name: string;
  on: boolean;
}

export function createReloadToast({
  doc,
  t,
  onReload,
}: {
  doc?: any;
  t: (k: string, vars?: Record<string, unknown>) => string;
  onReload?: () => void;
}) {
  let host: any = null;
  let shadow: any = null;
  let wrap: any = null;
  let card: any = null;
  let mini: any = null;
  let lastSig = '';
  let dismissedSig = '';
  let currentItems: ReloadToastItem[] = [];
  let mounted = false;

  function el(tag: string, cls?: string, text?: string) {
    const n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function mount(): boolean {
    if (mounted) return true;
    if (!doc || !doc.body) return false;
    host = doc.createElement('div');
    host.id = 'sk-reload-toast';
    shadow = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    const st = el('style'); st.textContent = CSS; shadow.appendChild(st);
    wrap = el('div', 'wrap'); wrap.hidden = true;
    card = el('div', 'card'); card.hidden = false;
    mini = el('button', 'mini'); mini.type = 'button'; mini.hidden = true;
    mini.addEventListener('click', () => { dismissedSig = ''; render(); });
    wrap.appendChild(card); wrap.appendChild(mini);
    shadow.appendChild(wrap);
    doc.body.appendChild(host);
    mounted = true;
    return true;
  }

  function render() {
    if (!wrap || !card || !mini) return;
    const n = currentItems.length;
    if (!n) { wrap.hidden = true; return; }
    const sig = currentItems.map((x) => `${x.id}:${x.on}`).sort().join(',');
    wrap.hidden = false;
    if (dismissedSig && dismissedSig === sig) {
      card.hidden = true;
      mini.hidden = false;
      mini.textContent = '';
      mini.innerHTML = '';
      const ic = el('span'); ic.innerHTML = REFRESH_SVG; ic.style.display = 'inline-flex';
      mini.appendChild(ic);
      mini.appendChild(el('span', '', `${t('ui.rt.mini', { n })}`));
      return;
    }
    card.hidden = false;
    mini.hidden = true;
    card.textContent = '';
    const head = el('div', 'head');
    const ic = el('div', 'icon'); ic.innerHTML = REFRESH_SVG;
    head.appendChild(ic);
    head.appendChild(el('div', 'ttl', t('ui.rt.title')));
    const close = el('button', 'close', '×'); close.type = 'button'; close.title = t('ui.rt.later');
    close.addEventListener('click', () => { dismissedSig = sig; render(); });
    head.appendChild(close);

    const body = el('div', 'body', t('ui.rt.body'));
    const itemsBox = el('div', 'items');
    for (const it of currentItems.slice(0, 3)) {
      const row = el('div', 'it');
      row.appendChild(el('span', 'k', it.on ? t('ui.rt.turnOn') : t('ui.rt.turnOff')));
      row.appendChild(el('span', 'n', it.name));
      itemsBox.appendChild(row);
    }
    if (currentItems.length > 3) {
      itemsBox.appendChild(el('div', 'more', t('ui.rt.more', { n: currentItems.length - 3 })));
    }
    const actions = el('div', 'actions');
    const later = el('button', 'btn btn-later', t('ui.rt.later')); later.type = 'button';
    later.addEventListener('click', () => { dismissedSig = sig; render(); });
    const reload = el('button', 'btn btn-reload'); reload.type = 'button';
    const ric = el('span'); ric.innerHTML = REFRESH_SVG; ric.style.display = 'inline-flex';
    reload.appendChild(ric);
    reload.appendChild(el('span', '', t('ui.rt.reloadNow')));
    reload.addEventListener('click', () => { if (typeof onReload === 'function') onReload(); });
    actions.appendChild(later);
    actions.appendChild(reload);
    if (typeof card.append === 'function') {
      card.append(head, body, itemsBox, actions);
    } else {
      card.appendChild(head);
      card.appendChild(body);
      card.appendChild(itemsBox);
      card.appendChild(actions);
    }
  }

  function update(items: ReloadToastItem[]) {
    if (!mounted && !mount()) return;
    const list = Array.isArray(items) ? items : [];
    const sig = list.map((x) => `${x.id}:${x.on}`).sort().join(',');
    currentItems = list;
    if (sig !== lastSig) { lastSig = sig; dismissedSig = ''; }
    render();
  }

  function destroy() {
    if (host && host.parentNode) host.parentNode.removeChild(host);
    host = null;
    mounted = false;
  }

  return { update, destroy, get mounted() { return mounted; } };
}
