# SteamPlus 隐私政策

版本 3.1.0 ｜ 生效日期：2027-01-01 ｜ 适用产品：SteamPlus 浏览器扩展（Chrome / Microsoft Edge）

## 1. 核心原则：本地运行、最小收集

SteamPlus 是一款为 Steam 商店、Steam 社区及支持的游戏社区网站提供页面增强功能的扩展。本扩展**不运营收集用户个人数据的服务器**，不内置广告 SDK，不进行跨站广告追踪，不出售任何用户数据。

## 2. 本地存储的数据

- 您的功能开关、模块开关、界面主题、语言偏好及上游脚本自身的本地偏好通过浏览器本地接口 `chrome.storage.local` 保存在您自己的设备上。
- 部分脚本功能（如社交中心、AI 助手）由您主动填写的 Steam Web API Key 或第三方 AI API Key 仅保存在浏览器本地存储中，用于您主动发起的 API 调用。
- 您可随时在扩展设置页关闭相关模块、重置开关或通过浏览器「清除扩展数据」彻底删除上述本地数据。

## 3. 网络请求与数据流向

所有网络请求均从您自己的浏览器直接发出，目标为您正在使用的网站或您启用功能所必需的服务本身，不会发送至扩展作者控制的服务器：

- **Steam 官方服务**（如 `store.steampowered.com`、`steamcommunity.com`、`api.steampowered.com`）：用于读取或展示您主动请求的游戏价格、折扣、愿望单详情、好友公开动态与成就数据。Steam 登录状态 Cookie 仅保留在浏览器对 Steam 域名的标准会话请求中。
- **启用的游戏数据/比价接口**：当您启用特定价格/数据功能时，浏览器直接向对应数据提供方查询公开游戏价格或榜单数据。
- **您自行配置的 AI 接口**：仅当您开启 AI 助手模块并主动提交问题时，浏览器才会将您的提问内容与您自己的 API Key 发往您所配置的模型服务地址。

## 4. 权限用途摘要

- `scripting` / 主机权限：按用户开关向匹配的游戏/商店页面注入扩展包内本地脚本，以及支持脚本查询公开数据。
- `storage`：本地保存开关与偏好设置。
- `tabs`：识别当前页面场景、同步已打开页面的开关状态、更新扩展角标。
- `notifications`：转发您启用的脚本通过标准脚本接口主动请求的任务提醒通知。
- `clipboardWrite`：仅在您主动点击复制/导出时把文本写入剪贴板。

本扩展**不执行远程下载的脚本代码**；所有功能脚本均随扩展包本地分发。本扩展非 Valve Corporation 官方产品，与 Valve 无隶属或背书关系。

## 5. 联系我们

- 官方网站：https://steamplus.cn 、 https://steamkit.cn
- 上游开源仓库：https://github.com/steamplus-kit/steam-scriptcat-scripts

---

# SteamPlus Privacy Policy (English)

Version 3.1.0 | Effective: 2027-01-01 | Applies to: SteamPlus browser extension (Chrome / Microsoft Edge)

## 1. Summary

SteamPlus runs locally in your browser. We do not operate servers that collect your personal data, include no advertising or tracking SDKs, and never sell user data.

## 2. Locally Stored Data

Feature switches, module settings, theme, language and user-script preferences are stored locally in `chrome.storage.local` on your device. Optional API keys that you enter yourself (such as a Steam Web API Key or your own AI provider key) stay in local browser storage and are used only for API calls that you initiate. You can delete them at any time by clearing extension data in your browser.

## 3. Network Requests

- Requests go directly from your browser to Steam official endpoints (store.steampowered.com, steamcommunity.com, api.steampowered.com) when you use Steam-related features; Steam session cookies remain within your browser's Steam session.
- When you enable specific price/discount modules, requests go directly to the public game data/price services needed by those modules.
- If you enable the AI assistant and send a prompt, your prompt and your own API key are sent only to the AI endpoint you configured.
- None of this data is sent to servers controlled by the extension developer.

## 4. Permissions & Remote Code

Permissions (`scripting`, `storage`, `tabs`, `notifications`, `clipboardWrite` and HTTP/HTTPS host access) are used solely to inject bundled scripts on supported pages, save local preferences, show current-page controls, display script-requested notifications and perform user-initiated copy actions. All JavaScript is bundled inside the extension package; the extension does not execute remotely hosted code.

## 5. Contact & Non-Affiliation

Official sites: https://steamplus.cn , https://steamkit.cn . Upstream source & issues: https://github.com/steamplus-kit/steam-scriptcat-scripts . SteamPlus is an independent open-source project and is not affiliated with or endorsed by Valve Corporation.