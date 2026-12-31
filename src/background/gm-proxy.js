// 后台 GM_xmlhttpRequest / 通知 / 菜单窗口 代理（供 gm-shim.js 在内容脚本中发跨域请求）
// 协议与上游 gm-shim.js 对齐：
//  GM_XHR { id?, method, url, headers, data, timeout, responseType } →
//    文本：{ ok, status, statusText, responseHeaders, finalUrl, responseText }
//    二进制：{ ok, status, statusText, responseHeaders, finalUrl, binary:true, bodyBase64, contentType, byteLength }
//  GM_XHR_ABORT { id }；GM_NOTIFY { title, message }；STEAMKIT_MENU_OPEN

const controllers = new Map();

// 需要带登录态（Cookie）访问的域：Steam 自身 + 外部脚本实际使用的登录域。
// 杉果脚本自带 Bearer 令牌头、KeyScanDumper 只对 Steam 发激活请求，这里额外覆盖的是
// Steam 整理助手的 Givee / GamesForFarm 任务接口与杉果站点本身（避免登录态请求被静默去凭据）。
const CREDENTIAL_HOSTS = [
  'steampowered.com', 'steamcommunity.com',
  'sonkwo.cn', 'sonkwo.hk',
  'givee.club', 'gamesforfarm.com',
];
function shouldIncludeCredentials(urlStr) {
  try {
    const h = new URL(urlStr).hostname.toLowerCase();
    return CREDENTIAL_HOSTS.some((s) => h === s || h.endsWith('.' + s));
  } catch (_) { return false; }
}

function headersToLines(headers) {
  const out = [];
  headers.forEach((v, k) => { out.push(`${k}: ${v}`); });
  return out.join('\r\n');
}

function arrayBufferToBase64(buf) {
  const bytes = new Uint8Array(buf);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

async function doGmXhr(d = {}) {
  const method = String(d.method || 'GET').toUpperCase();
  const init = { method, credentials: shouldIncludeCredentials(d.url) ? 'include' : 'omit' };
  if (d.headers && typeof d.headers === 'object') init.headers = d.headers;
  if (method !== 'GET' && method !== 'HEAD' && d.data !== undefined && d.data !== null) init.body = d.data;

  let timer = null;
  if (Number(d.timeout) > 0 && typeof AbortController === 'function') {
    const ctrl = new AbortController();
    init.signal = ctrl.signal;
    if (d.id) controllers.set(d.id, ctrl);
    timer = setTimeout(() => { try { ctrl.abort(); } catch (_) {} }, Number(d.timeout));
  }

  try {
    const resp = await fetch(d.url, init);
    const headersText = headersToLines(resp.headers);
    const common = {
      ok: true, status: resp.status, statusText: resp.statusText,
      responseHeaders: headersText, finalUrl: resp.url || d.url,
      contentType: resp.headers.get('content-type') || '',
    };
    if (d.responseType === 'blob' || d.responseType === 'arraybuffer') {
      const buf = await resp.arrayBuffer();
      return { ...common, binary: true, bodyBase64: arrayBufferToBase64(buf), byteLength: buf.byteLength };
    }
    const text = await resp.text();
    return { ...common, responseText: text };
  } catch (e) {
    const isAbort = e && e.name === 'AbortError'; return { ok: false, timedOut: isAbort, status: 0, statusText: String((e && e.name) || 'Error'), error: String((e && e.message) || e), responseText: '' };
  } finally {
    if (timer) clearTimeout(timer);
    if (d.id) controllers.delete(d.id);
  }
}

/** 处理后台消息；命中代理消息时返回 Promise，否则返回 null */
export function createGmProxy({ api = globalThis.chrome, settingsUrl = 'ui/settings.html' } = {}) {
  function handle(msg, sender = {}) {
    if (!msg || typeof msg.type !== 'string') return null;
    if (msg.type === 'GM_XHR') { const d = msg.details ? { ...msg.details } : { ...msg }; if (d.id === undefined && msg.id !== undefined) d.id = msg.id; return doGmXhr(d); }
    if (msg.type === 'GM_XHR_ABORT') {
      const ctrl = msg.id && controllers.get(msg.id);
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
      } catch (_) { /* 通知不可用时忽略 */ }
      return Promise.resolve({ ok: true });
    }
    if (msg.type === 'STEAMKIT_MENU_OPEN' || msg.type === 'SK_OPEN_SETTINGS') {
      try {
        const url = api.runtime.getURL(settingsUrl);
        if (api.windows && api.windows.create) {
          api.windows.create({ url, type: 'popup', width: 960, height: 720 });
        } else if (api.tabs && api.tabs.create) {
          api.tabs.create({ url });
        }
      } catch (_) { /* ignore */ }
      return Promise.resolve({ ok: true });
    }
    return null;
  }
  return { handle };
}
