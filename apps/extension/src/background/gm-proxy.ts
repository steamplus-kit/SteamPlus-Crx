// Background GM_xmlhttpRequest, notification, and settings-window proxy for userscripts.

const controllers = new Map<string | number, AbortController>();

const CREDENTIAL_HOSTS = [
  'steampowered.com',
  'steamcommunity.com',
  'sonkwo.cn',
  'sonkwo.hk',
  'givee.club',
  'gamesforfarm.com',
];

function shouldIncludeCredentials(urlStr: string): boolean {
  try {
    const h = new URL(urlStr).hostname.toLowerCase();
    return CREDENTIAL_HOSTS.some((s) => h === s || h.endsWith('.' + s));
  } catch (_) { return false; }
}

function headersToLines(headers: Headers): string {
  const out: string[] = [];
  headers.forEach((v, k) => { out.push(`${k}: ${v}`); });
  return out.join('\r\n');
}

function arrayBufferToBase64(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, Array.from(bytes.subarray(i, i + chunk)));
  }
  return btoa(binary);
}

async function doGmXhr(d: Record<string, any> = {}) {
  const method = String(d.method || 'GET').toUpperCase();
  const init: RequestInit = {
    method,
    credentials: shouldIncludeCredentials(String(d.url || '')) ? 'include' : 'omit',
  };
  if (d.headers && typeof d.headers === 'object') init.headers = d.headers;
  if (method !== 'GET' && method !== 'HEAD' && d.data !== undefined && d.data !== null) init.body = d.data;

  let timer: ReturnType<typeof setTimeout> | null = null;
  if (Number(d.timeout) > 0 && typeof AbortController === 'function') {
    const ctrl = new AbortController();
    init.signal = ctrl.signal;
    if (d.id !== undefined) controllers.set(d.id, ctrl);
    timer = setTimeout(() => { try { ctrl.abort(); } catch (_) {} }, Number(d.timeout));
  }

  try {
    const resp = await fetch(String(d.url), init);
    const headersText = headersToLines(resp.headers);
    const common = {
      ok: true,
      status: resp.status,
      statusText: resp.statusText,
      responseHeaders: headersText,
      finalUrl: resp.url || d.url,
      contentType: resp.headers.get('content-type') || '',
    };
    if (d.responseType === 'blob' || d.responseType === 'arraybuffer') {
      const buf = await resp.arrayBuffer();
      return { ...common, binary: true, bodyBase64: arrayBufferToBase64(buf), byteLength: buf.byteLength };
    }
    const text = await resp.text();
    return { ...common, responseText: text };
  } catch (e: any) {
    const isAbort = Boolean(e && e.name === 'AbortError');
    return {
      ok: false,
      timedOut: isAbort,
      status: 0,
      statusText: String((e && e.name) || 'Error'),
      error: String((e && e.message) || e),
      responseText: '',
    };
  } finally {
    if (timer) clearTimeout(timer);
    if (d.id !== undefined) controllers.delete(d.id);
  }
}

export function createGmProxy({
  api = (globalThis as any).chrome,
  settingsUrl = 'settings.html',
}: {
  api?: any;
  settingsUrl?: string;
} = {}) {
  function handle(msg: any, _sender: any = {}): Promise<any> | null {
    if (!msg || typeof msg.type !== 'string') return null;
    if (msg.type === 'GM_XHR') {
      const d = msg.details ? { ...msg.details } : { ...msg };
      if (d.id === undefined && msg.id !== undefined) d.id = msg.id;
      return doGmXhr(d);
    }
    if (msg.type === 'GM_XHR_ABORT') {
      const ctrl = msg.id !== undefined ? controllers.get(msg.id) : undefined;
      if (ctrl) { try { ctrl.abort(); } catch (_) {} controllers.delete(msg.id); }
      return Promise.resolve({ ok: true });
    }
    if (msg.type === 'GM_NOTIFY') {
      try {
        if (api && api.notifications && api.notifications.create) {
          api.notifications.create({
            type: 'basic',
            iconUrl: api.runtime.getURL('icons/icon128.png'),
            title: String(msg.title || 'SteamPlus').slice(0, 80),
            message: String(msg.message || '').slice(0, 300),
          });
        }
      } catch (_) { /* notifications unavailable */ }
      return Promise.resolve({ ok: true });
    }
    if (msg.type === 'STEAMKIT_MENU_OPEN' || msg.type === 'SK_OPEN_SETTINGS') {
      try {
        const url = api.runtime.getURL(settingsUrl);
        if (api.tabs && api.tabs.create) {
          api.tabs.create({ url });
        } else if (api.windows && api.windows.create) {
          api.windows.create({ url, type: 'popup', width: 1080, height: 760 });
        }
      } catch (_) { /* ignore */ }
      return Promise.resolve({ ok: true });
    }
    return null;
  }
  return { handle };
}
