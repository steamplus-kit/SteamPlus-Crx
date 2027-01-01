# Privacy Practices & Data Disclosure Guide (隐私与数据披露填写指南)

For Chrome Web Store「隐私权 / Privacy practices」tab and Microsoft Edge Partner Center「隐私 / Privacy」section. All facts below match `v3.1.0` code.

---

## 1. Privacy policy URL（必填）

两个商店后台都强制要求一个**公开可访问的 HTTPS 隐私政策 URL**。代码和本地文件无法替代这一步。

- 已为您生成可直接部署的独立静态页：`privacy/privacy-policy.html`（中英双语，内联 CSS，无外部依赖）及 `privacy/privacy-policy.md`。
- 建议部署地址（任选其一，必须真实可访问后再填）：
  - `https://steamplus.cn/privacy.html`（把 HTML 放到 `steamplus.cn` 站点根目录命名 `privacy.html`）
  - 或 GitHub Pages 公开地址（例如把 `privacy-policy.md` 放到公开仓库并开启 Pages）。
- **填表前先在自己浏览器打开该 URL 确认返回 200**，不要填尚未部署的地址，否则商店初审会因链接无效打回。

## 2. 单一用途说明（Single purpose description）

Chrome Web Store 隐私标签页第一栏「Single purpose / 单一用途」：

```text
Enhance the Steam Store, Steam Community and supported gaming-store/community web pages by providing user-controlled feature modules (wishlist sidebar, community social hub, badge card tools and page utilities) that run locally in the user's browser.
```

中文参考：

```text
在 Steam 商店、Steam 社区及支持的游戏网站页面中，为用户提供可自由开关的本地页面增强模块（愿望单侧栏、社区社交中心、徽章卡片工具与页面辅助功能）。
```

## 3. 权限理由与远程代码

按 `permissions-justification.md` 中每个权限的英文块逐一粘贴到对应的 Permission justification 文本框；「远程代码 / Remote code」选 **No（否 / 未使用远程代码）**。

## 4. 数据类型勾选（Data collection / 数据收集）

### 事实基础（代码已核实）

- 扩展不运营接收用户数据的开发者服务器，无统计埋点、无广告 SDK、无第三方追踪脚本。
- 用户的功能开关、主题、语言等偏好只写入本地 `chrome.storage.local`（不使用 `storage.sync` 同步到云端）。
- 上游脚本需要联网时，通过后台 `GM_xmlhttpRequest` 从**用户浏览器直接**请求：
  - Steam 官方域名（商店价格/愿望单数据、`api.steampowered.com` 用户填写的 Steam Web API Key 与好友数据等）；
  - 用户启用功能对应的第三方游戏数据/价格站点（如游戏比价/榜单数据接口）；
  - 用户在 AI 助手功能中**自行配置**的模型 API 地址（仅当用户启用该模块并发起对话/分析时发送用户输入的提示词，使用用户自己的 API Key）。
- 扩展不会把 Steam 登录 Cookie、Steam API Key 或页面内容发送到开发者自己的服务器。帮助页亦声明页面脚本运行前会将 API Key / 令牌等敏感项从页面 localStorage 隔离移除（上游脚本通过本地存储管理自身密钥）。

### 推荐勾选口径（按 Chrome 官方「收集 Collection = 从用户设备传输到开发者或第三方」的定义）

Chrome 隐私表单中的 9 类数据项：**均不勾选**（即声明「不收集任何用户数据」），前提是数据只留在本地或仅按用户主动请求发往对应服务本身而不流向开发者或无关第三方：

| 表单项（英文标签） | 推荐选择 | 依据 |
| --- | --- | --- |
| Personally identifiable information | 不勾选 | 不收集姓名、邮箱、身份证等 |
| Health information | 不勾选 | 完全不涉及 |
| Financial and payment information | 不勾选 | 价格/消费统计在本地页面读取与展示，不传向开发者；支付密码不接触 |
| Authentication information | 不勾选（见下方说明） | 不收集账号密码；Steam Cookie 留在浏览器 Steam 会话内。若审核员对用户自填 Steam API Key 直连 Steam 官方 API 有异议，在下方补充说明即可（下方给出说明文字） |
| Personal communications | 不勾选 | 好友动态仅在本地页面渲染，不读取上传私信内容到开发者 |
| Location | 不勾选 | 区域比价按用户选择的地区参数请求 Steam，不采集精确定位 |
| Web history | 不勾选 | 仅用 `tabs` 查询当前标签 URL 匹配本地页面规则，不记录或上传浏览历史 |
| User activity | 不勾选 | 点击/开关记录仅存本地 `chrome.storage.local` |
| Website content | 不勾选 | 页面 DOM 仅在本地注入 UI 使用，不将网页正文外传给开发者 |

**补充说明（建议粘贴到隐私表单的「其他信息 / Additional info」或认证备注中，透明解释直连数据流，避免审核歧义）：**

```text
Data flow clarification: No data is transmitted to servers controlled by the extension developer. Preferences (feature switches, theme, language) are stored only in local chrome.storage.local. When the user enables specific features and requests data, the browser makes direct API requests to the relevant service itself: Steam official endpoints (api.steampowered.com, store.steampowered.com, steamcommunity.com — where the user optionally supplies their own Steam Web API Key, kept in local browser storage and sent only to Steam's API as query authentication), public game price/discount data endpoints for enabled price features, or the user's own configured AI provider endpoint (only when the user actively uses the AI feature with their own API key). The user can disable any feature at any time in the settings page to stop its associated requests.
```

### 三项官方承诺勾选（Chrome「数据使用」认证复选框）

三项均勾选「是 / I certify」：
1. 不出售用户数据 / 不将数据转移给第三方用于广告（遵守不销售与不转移承诺）。
2. 除单一用途必需外不将数据用于其他目的（Compliance with limited use requirements）。
3. 不将数据用于判断用户信用资质 或放贷（Creditworthiness）。

## 5. 可见披露与审核测试账号

- Chrome 隐私表单「是否向用户清晰披露数据用途」：**勾选是**。商店长描述与隐私政策均已写明本地运行、不收集数据、直连 Steam 等接口的数据流。
- 审核员登录/测试说明（Review notes 可加）：
  - 本扩展大部分功能在 Steam 公开页面（如商店页面 `https://store.steampowered.com`、徽章页面 `https://steamcommunity.com/market` 公开页面）无需登录即可查看增强效果；部分与「我的愿望单 / 好友动态 / 游戏库」相关的功能需要测试账号拥有若干愿望单/好友或游戏。
  - **「批量点赞」等写账户功能默认关闭**，审核员可在设置页「社区动态与社交中心」模块中查看其「写账户」红标与默认关闭状态；不需要登录测试账号即可审核安全开关逻辑。
