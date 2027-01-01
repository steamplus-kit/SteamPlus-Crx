# Permission Justification & Remote Code Declaration

Use these texts in the Chrome Web Store **Privacy practices → Permission justification** fields and Microsoft Edge Partner Center **Certification notes / Notes for certification**. English blocks are recommended for reviewers; Chinese translations follow for reference.

Scope: package version `3.1.0` (built by `bun run pack:store`). `offscreen` was removed because it was unused in code.

---

## 1. Manifest permissions (5 API permissions)

Final `manifest.json` permissions array:
`["clipboardWrite", "storage", "notifications", "tabs", "scripting"]`

### `scripting`

**English (paste into Chrome form):**

```text
Used to register, unregister and query bundled, locally packaged script chains (chrome.scripting.registerContentScripts / unregisterContentScripts / getRegisteredContentScripts) and inject packaged local script files (chrome.scripting.executeScript) strictly when the user toggles a feature on/off or opens a supported game/store page. No remote scripts are fetched or executed. Used in extension background registration (src/background/register.ts) and toggle sync.
```

**中文参考：**

用于按用户开关状态动态注册/注销扩展包内本地的脚本链（`registerContentScripts`/`unregisterContentScripts`/`getRegisteredContentScripts`），并在用户开启功能时向匹配页面注入包内本地脚本文件（`executeScript`）。不下载或执行任何远程脚本代码。

### `storage`

**English:**

```text
Used with chrome.storage.local to persist the user's feature switches, module three-state settings, theme/language preferences and user-script settings (key 'sk.v2') locally on the device. Data is never uploaded to a developer server; chrome.storage.sync is not used.
```

**中文参考：**

使用 `chrome.storage.local` 在本地保存用户的功能开关、模块三态、主题语言偏好及脚本本地配置（`sk.v2`），不上传至开发者服务器，未使用 `storage.sync`。

### `tabs`

**English:**

```text
Used to detect the active tab's URL to show the relevant "Current page" feature switches in settings/popup, query open matching tabs (chrome.tabs.query) to synchronize toggled feature states without forcing manual reloads, open local extension pages (settings/help) via chrome.tabs.create, and clean up per-tab state or update the toolbar enabled-feature badge via chrome.action.setBadgeText on tab activation/removal. Tab browsing history is not collected or transmitted.
```

**中文参考：**

用于识别当前标签页 URL 以展示「当前页面」可用功能、查询已打开的相关标签页（`tabs.query`）同步用户刚修改的功能开关、通过 `tabs.create` 打开本地设置/帮助页、在标签页激活/关闭时清理标签级状态并通过 `action.setBadgeText` 更新工具栏角标。不收集或上传浏览历史。

### `notifications`

**English:**

```text
Used solely to forward notifications requested by enabled, bundled user scripts that call the userscript API GM_notification (message type 'GM_NOTIFY' in background gm-proxy.ts). Notifications are created via chrome.notifications.create with the bundled icon128.png and short title/message text (truncated to 80/300 chars). No marketing or push notifications are sent.
```

**中文参考：**

仅用于响应用户已启用的包内脚本通过标准用户脚本接口 `GM_notification` 主动发起的系统通知（后台消息 `GM_NOTIFY` 调用 `chrome.notifications.create`），不发送营销或推送广告通知。

### `clipboardWrite`

**English:**

```text
Used so that user-initiated "Copy" actions in bundled scripts and UI work reliably (e.g. copying decision/summary text, activation data export text, guide BBCode and GM_setClipboard calls). Only writes to the clipboard when the user clicks a copy/export action; the extension never reads or monitors clipboard contents and does not request clipboardRead.
```

**中文参考：**

用于用户主动点击「复制 / 导出复制」时写入剪贴板（如决策摘要复制、激活数据导出文本、指南格式文本复制及脚本 `GM_setClipboard` 调用）。不读取或监听剪贴板内容，未申请 `clipboardRead`。

---

## 2. Host permissions / broad hosts (`http://*/*` and `https://*/*`)

**English (paste into host permission justification & review notes):**

```text
Broad HTTP/HTTPS host permissions are required for two core capabilities:
(1) Cross-origin GM_xmlhttpRequest proxying performed by the background service worker for enabled, bundled user scripts that query game prices, discounts, Steam Web API data or user-configured endpoints; MV3 cross-origin fetch from the service worker requires matching host_permissions. Requests go directly from the user's browser to those data services.
(2) Dynamic content-script registration (chrome.scripting.registerContentScripts) for bundled module chains whose declared match patterns span multiple game/community domains, plus page bridge scripts.

Primary content-script match domains explicitly listed in manifest content_scripts: store.steampowered.com, checkout.steampowered.com, steamcommunity.com, steamdb.info, keylol.com, steamdb.keylol.com, nexusmods.com, sonkwo.cn / sonkwo.hk, epicgames.com / store.epicgames.com, ea.com, givee.club, give.gamesforfarm.com, fanatical.com, humblebundle.com, dailyindiegame.com.

Additional notes for reviewers:
- A bundled helper script (steamloopback.js, matched only on https://steamloopback.host/*) is present for compatibility with Steam's internal desktop client loopback browser; steamloopback.host is not a public website and this rule never activates on normal public web pages.
- The bridge content script (content-scripts/bridge.js) is registered at document_start on http/https URLs to initialize local bridge metadata and reconcile enabled module bridges only on pages where the user enabled matching features; it does not perform background data collection.
- web_accessible_resources exposes only icons/*, settings.html, help.html, about.html and ui/* so in-page controls can display bundled icons and link to local extension pages.
```

**中文参考：**

宽 HTTP/HTTPS 主机权限用于两个核心功能：
1) 后台为用户已启用脚本代理跨域 `GM_xmlhttpRequest` 请求（查询游戏价格、折扣、Steam Web API 或用户自配接口），MV3 后台跨域 fetch 必须匹配 `host_permissions`；
2) 按用户开关动态注册包内模块脚本链，这些上游正源脚本的 `@match` 声明覆盖 Steam、SteamDB、其乐、杉果、Epic、EA、Nexus Mods、Humble Bundle 等多个游戏站点。
另说明：包内 `steamloopback.js` 仅匹配 `https://steamloopback.host/*`（Steam 桌面客户端内部回环域，非公开网站，普通网页不会触发）。

---

## 3. Remote code / 远程代码声明

Chrome Web Store「是否使用远程代码」：**选「否 / No」**。Microsoft Edge 同理声明不使用远程代码。

**English (paste if asked for remote code justification or in review notes):**

```text
Does your extension use remote code? No.

All JavaScript files — background service worker, content scripts, UI bundles, vendored upstream userscripts (modules/ and data/), gm-prime.js, scripts-meta.js and bridge scripts — are bundled locally inside the submitted .zip at build time. The extension does not fetch or execute remote JavaScript from CDNs or external servers, and modules/ contains zero eval() calls.

One bundled userscript helper (tag-filter-library.js) inserts an inline <script> element whose textContent is the stringified local function wishlistPageBridge (shipped inside the same local file) with the page's CSP nonce, purely to bridge data into Steam's page main world. It executes local packaged code only, never remote code. Network requests made by scripts fetch JSON/data only (prices, Steam API results), never executable script code.
```

**中文参考：**

所有 JavaScript（后台、内容脚本、界面、打包进 `modules/` 与 `data/` 的上游脚本、共享库等）均在构建期写入扩展包内，运行时不会从 CDN 或外部服务器加载执行 JS。包内唯一的 `<script>` 注入是将同一本地文件内定义的函数序列化后内联写入页面主世界以绕过页面 CSP 限制，执行的仍是扩展包内本地代码；网络请求仅获取价格、API 等 JSON 数据而非代码。

---

## 4. Internal code evidence reference (for maintainers, not for paste boxes)

| Permission / Scope | Verified code location |
| --- | --- |
| `scripting` | `apps/extension/src/platform/scripting.ts`, `apps/extension/src/background/register.ts` |
| `storage` | `apps/extension/src/platform/storage.ts`, `apps/extension/src/content/sk-bridge.js` (`sk.v2`) |
| `tabs` | `apps/extension/src/background/tabs-sync.ts`, `apps/extension/entrypoints/background.ts` (`tabs.onRemoved` / `tabs.onActivated` / `setBadgeText`), `src/background/gm-proxy.ts` (`tabs.create` for settings) |
| `notifications` | `apps/extension/src/background/gm-proxy.ts` (`GM_NOTIFY` -> `api.notifications.create`) |
| `clipboardWrite` | Upstream modules using copy / `GM_setClipboard`: `steam-collection-manager.js`, `steam-guide-editor.js`, `sonkwo-platform-enhancer.js`, plus feature export/copy actions (`registerkey.export`, `wishlist.decision`, `replay.export`) |
| `offscreen` (removed) | Zero references in `apps/extension/src`, `entrypoints` and built `background.js` before removal; dropped from `manifest.base.json` |
