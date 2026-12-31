// 第三方 CDN 依赖与外部仓库脚本的本地缓存（构建可离线复现）：
//  node build/vendor-deps.mjs            缺失时下载并写入 upstream/vendor/vendor-lock.json
//  node build/vendor-deps.mjs --offline  只校验，不联网（缺文件直接报错）
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { VENDOR_DIR, VENDOR_LOCK } from './upstream-config.mjs';

export const VENDOR_DEPS = [
  {
    file: 'jszip-3.9.1.min.js',
    url: 'https://cdn.jsdelivr.net/npm/jszip@3.9.1/dist/jszip.min.js',
    name: 'JSZip',
    version: '3.9.1',
    license: 'MIT',
    usedBy: ['cloud'],
  },
  {
    file: 'heic2any-0.0.4.min.js',
    url: 'https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js',
    name: 'heic2any',
    version: '0.0.4',
    license: 'MIT',
    usedBy: ['showcase'],
  },
  // ---- 独立仓库维护的外部用户脚本（oXnMe，MIT）：按仓库原文件拉取，指纹锁在 vendor-lock.json ----
  {
    file: 'ext-steam-psplus.user.js',
    url: 'https://raw.githubusercontent.com/steamplus-kit/steam-psplus-overlay/main/steam-psplus.user.js',
    name: 'Steam × PS Plus 会免游戏显示',
    version: '1.3.4',
    license: 'MIT',
    usedBy: ['psplus'],
    kind: 'external-script',
    repo: 'https://github.com/steamplus-kit/steam-psplus-overlay',
    author: 'oXnMe',
  },
  {
    file: 'ext-steam-tidy.user.js',
    url: 'https://raw.githubusercontent.com/steamplus-kit/steam-tidy/main/steam-tidy.user.js',
    name: 'Steam 整理助手',
    version: '1.1.0',
    license: 'MIT',
    usedBy: ['tidy'],
    kind: 'external-script',
    repo: 'https://github.com/steamplus-kit/steam-tidy',
    author: 'oXnMe',
  },
  {
    file: 'ext-keyscan-dumper.user.js',
    url: 'https://raw.githubusercontent.com/steamplus-kit/steam-keyscan-dumper/main/KeyScanDumper.user.js',
    name: 'KeyScanDumper',
    version: '1.3.9',
    license: 'MIT',
    usedBy: ['keyscan'],
    kind: 'external-script',
    repo: 'https://github.com/steamplus-kit/steam-keyscan-dumper',
    author: 'oXnMe',
  },
];

const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');

export async function ensureVendorDeps({ offline = false, log = console.log } = {}) {
  fs.mkdirSync(VENDOR_DIR, { recursive: true });
  let lock = { schema: 1, deps: [] };
  if (fs.existsSync(VENDOR_LOCK)) {
    try { lock = JSON.parse(fs.readFileSync(VENDOR_LOCK, 'utf8')); } catch (_) { /* 重建 */ }
  }
  const locked = new Map((lock.deps || []).map((d) => [d.file, d]));
  const out = [];
  for (const dep of VENDOR_DEPS) {
    const abs = path.join(VENDOR_DIR, dep.file);
    if (!fs.existsSync(abs)) {
      if (offline) throw new Error(`离线模式缺少第三方依赖缓存：${abs}（先联网运行 node build/vendor-deps.mjs）`);
      log(`[vendor] 下载 ${dep.name} ${dep.version} ← ${dep.url}`);
      const res = await fetch(dep.url, { redirect: 'follow' });
      if (!res.ok) throw new Error(`下载失败 ${dep.url}: HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(abs, buf);
    }
    const buf = fs.readFileSync(abs);
    try { new vm.Script(buf.toString('utf8'), { filename: dep.file }); }
    catch (e) { throw new Error(`第三方依赖语法校验失败 ${dep.file}: ${e.message}`); }
    const digest = sha256(buf);
    const prev = locked.get(dep.file);
    if (prev && prev.sha256 && prev.sha256 !== digest) {
      throw new Error(`第三方依赖指纹与 vendor-lock.json 不一致：${dep.file}\n  lock=${prev.sha256}\n  disk=${digest}`);
    }
    out.push({ ...dep, bytes: buf.length, sha256: digest });
  }
  const next = { schema: 1, note: '第三方 CDN 依赖与独立仓库外部脚本的本地缓存；由 build/vendor-deps.mjs 生成，勿手改。kind=external-script 为独立仓库维护的用户脚本（原作者与仓库见各条目 repo/author）。', deps: out };
  const prevText = fs.existsSync(VENDOR_LOCK) ? fs.readFileSync(VENDOR_LOCK, 'utf8') : '';
  const nextText = JSON.stringify(next, null, 2) + '\n';
  if (prevText !== nextText) fs.writeFileSync(VENDOR_LOCK, nextText, 'utf8');
  return next;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))) {
  ensureVendorDeps({ offline: process.argv.includes('--offline') })
    .then((r) => console.log(`[vendor] ${r.deps.length} 个依赖就绪：${r.deps.map((d) => `${d.file}(${d.bytes}B)`).join(', ')}`))
    .catch((e) => { console.error('[vendor] 失败：' + e.message); process.exit(1); });
}
