# Chrome Web Store & Microsoft Edge Add-ons 上架发布手册（v3.1.0）

本手册说明如何把已准备好的扩展包、图片和文案提交到两家商店并走完发布流程。当前已准备好**可直接上传的本地扩展包和全部素材**，尚未向任何商店后台发起实际上传（原因与需要您提供的输入见文末第 6 节）。

---

## 1. 交付目录结构（都在 `dist/store-submission/` 下）

```text
dist/store-submission/
├── README.md                           # 中文总索引
├── packages/
│   ├── steamplus-3.1.0-chrome-store.zip   # Chrome Web Store 上传包（zip 根目录直接是 manifest.json）
│   ├── steamplus-3.1.0-edge-store.zip     # Microsoft Edge Add-ons 上传包
│   └── SHA256SUMS.txt                     # 两个 zip 的 SHA-256 校验值
├── images/
│   ├── chrome/
│   │   ├── icon-128x128.png               # 商店图标参考（包内已含同名尺寸图标）
│   │   ├── logo-256x256.png               # 256×256 大图标（备用）
│   │   ├── screenshot-1-1280x800.jpg     # 1280×800 JPG（无 alpha，符合 Chrome 24-bit 要求）
│   │   ├── screenshot-2-1280x800.jpg
│   │   ├── screenshot-3-1280x800.jpg
│   │   ├── screenshot-4-1280x800.jpg
│   │   ├── screenshot-5-1280x800.jpg
│   │   ├── promo-small-440x280.jpg        # 小宣传图 440×280
│   │   ├── promo-large-920x680.jpg        # 大宣传图 920×680（可选）
│   │   └── promo-marquee-1400x560.jpg     # 横幅宣传图 1400×560（可选）
│   └── edge/
│       ├── logo-256x256.png               # Edge 必填商店徽标 256×256 PNG
│       ├── icon-128x128.png
│       └── screenshot-1..5-1280x800.jpg   # Edge 截图（JPG/PNG 均可，最多可放 6 张）
├── listing/
│   ├── listing.zh-CN.md                   # 中文功能介绍（短描述/长描述/关键词）
│   ├── listing.en.md                      # 英文功能介绍
│   ├── permissions-justification.md       # 权限用途说明（中英对照，可直接复制）+ 远程代码说明
│   └── privacy-data-disclosure.md         # 隐私实践勾选与单一用途说明
├── privacy/
│   ├── privacy-policy.html                # 可直接部署到官网的隐私政策页（中英双语）
│   └── privacy-policy.md
└── release/
    ├── publish-runbook.md                 # 本手册
    └── store-verification-report.md       # 包校验与 Chrome/Edge 实测报告
```

### 重新构建扩展包与素材命令（以后发新版本时用）

在仓库根目录执行（Bun 环境）：

```powershell
$env:Path = "$env:USERPROFILE\.bun\bin;$env:Path"
# 若 sibling 目录不在默认位置，指定含 vendored 依赖的旧扩展 ext 目录：
$env:SP_LEGACY_EXT_DIR = 'C:\CodeSpace\repos\others\SteamKit-Crx-clean\ext'
bun run pack:store
bun scripts/build-store-assets.mjs
```

注意：
- `bun run zip`（即 `wxt zip`）**不包含上游脚本链**，不能上传商店。上传商店请只用 `bun run pack:store` 产出的 `steamplus-3.1.0-*-store.zip`。
- 正式商店包与调试包内容一致（含全部上游脚本与 gm-prime），但**不带 `key`、不带调试专用文件**，并已移除未使用的 `offscreen` 权限（最终只剩 5 个 API 权限）。manifest 中的版本号取根 `package.json`（当前 `3.1.0`），升版本需按仓库规则同步 7 处版本文件（见 `AGENTS.md`）。

---

## 2. 发布前置条件（商店政策要求，需账号持有人准备）

1. **Chrome Web Store 开发者账号**：已注册、支付一次性开发者注册费（以页面显示为准，约 $5 USD）、验证联系邮箱、账号开启两步验证。
2. **Microsoft Partner Center 开发者账号**：已注册并完成开发者类型（个人或公司）身份验证；Edge 扩展上架免费（Partner Center 开发者注册本身按类型收费）。
3. **欧盟 DSA「交易者 / Trader」身份声明**：Chrome 与 Edge 后台都要求在「分发 / Distribution」或账户设置中声明是否属于欧盟《数字服务法》定义的商业交易者。纯个人非商业免费开源项目通常选「非交易者（Non-trader）」，若代表公司发布或带商业性质则选「交易者」并完成地址/联系方式公示验证——**这项由您按实际商业主体情况决定，不要代填**。
4. **公开隐私政策 URL**：先把 `privacy/privacy-policy.html` 部署到官网（建议 `https://steamplus.cn/privacy.html`）并确认浏览器能直接打开。

---

## 3. Chrome Web Store 上架步骤（网页后台）

入口：<https://chrome.google.com/webstore/devconsole>

1. **首次创建条目（拿到扩展 ID）**：点击「添加新内容 / Add new item」→ 上传 `packages/steamplus-3.1.0-chrome-store.zip`。上传成功后后台自动分配一个 32 位 `Extension ID`（正式商店 ID 由商店分配，与本地固定 key 无关），记下来备用。后续版本更新点进该条目上传新 zip 即可，无需重复创建。
2. **商店信息（Store listing）标签页**：
   - 语言选「中文（简体）」，另添加「英语」本地化。
   - 名称、简短说明、详细说明：复制 `listing/listing.zh-CN.md`（中文）和 `listing/listing.en.md`（英文）。注意 Chrome 商店条目名称若直接写 `SteamPlus`，也可按后台字数要求在商店信息里填写（建议 `SteamPlus - Steam 商店与社区增强工具箱`）。
   - 商店图标：上传 `images/chrome/icon-128x128.png`（或保持包内 `icons/icon128.png` 自动提取的图标）。
   - 屏幕截图：依次上传 `images/chrome/screenshot-1-1280x800.jpg` 到 `screenshot-5-1280x800.jpg`（尺寸精确 1280×800，JPG 无 alpha）。
   - 宣传图：小宣传图上传 `promo-small-440x280.jpg`；大宣传图上传 `promo-large-920x680.jpg`；横幅宣传图上传 `promo-marquee-1400x560.jpg`。
   - 类别：`工具`（Productivity）；官方网站 / 首页网址：`https://steamplus.cn`；支持网址：`https://steamplus.cn`（或 GitHub Issues）。
   - 软件包中的可见说明与合规信息：勾选非交易/交易声明（见第 2 节 DSA 项）。
3. **隐私权实践（Privacy practices）标签页**：
   - 隐私政策网址：填第 2 节已部署好的真实 URL（如 `https://steamplus.cn/privacy.html`）。
   - 单一用途说明：复制 `listing/privacy-data-disclosure.md` 第 2 节英文文本。
   - 权限理由：逐项把 `listing/permissions-justification.md` 的英文块粘贴进 `scripting`、`storage`、`tabs`、`notifications`、`clipboardWrite` 以及「主机权限 / Host permissions」对应文本框。
   - 远程代码：选择「否，我不使用远程代码」。
   - 数据使用：按 `privacy-data-disclosure.md` 第 4 节勾选（9 类数据均不勾选收集，勾选 3 项承诺复选框），并把「补充说明 Data flow clarification」段贴到备注栏以便审核员理解直连数据流。
4. **分发（Distribution）标签页**：
   - 可见性：`公开`（Public）；定价：`免费`；地区：按需全选或勾选目标地区（注意与 DSA trader 声明一致）。
   - 发布时机：选择「审核通过后立即发布」或「延迟发布（手动点发布）」。首次上架建议选审核通过后手动发布，方便先在草稿里检查公开页面效果。
5. **提交审核**：点击右上角「提交审核 / Submit for review」。审核时长常见为 1–7 天（宽主机权限首审可能更久，若被拒按驳回邮件中的权限问题补充说明重提即可，权限理由本文档已按驳回申诉口径写好）。

---

## 4. Microsoft Edge Add-ons 上架步骤（Partner Center）

入口：<https://partner.microsoft.com/dashboard> → 「Microsoft Edge 扩展 / Microsoft Edge Add-ons」

1. **首次创建扩展**：点击「创建新扩展 / Create new extension」（或「新建扩展提交」），直接上传 `packages/steamplus-3.1.0-edge-store.zip`（Edge 接受与 Chrome 相同结构的 MV3 zip）。上传成功后获得 `Product ID`（GUID），页面顶部 URL 也可看到。
2. **可用性（Availability）**：市场选择目标国家/地区，可见性选 `Public`，定价免费，按提示完成 DSA 交易者声明。
3. **属性（Properties）**：类别选 `Productivity / 效率`，支持页面/联系方式填 `https://steamplus.cn`，隐私政策 URL 填已部署的公开隐私政策地址。
4. **商店一览（Store listings）**：
   - 语言添加「中文（中国）」与「英语（美国）」。
   - 徽标（Logo）**必填 256×256**：上传 `images/edge/logo-256x256.png`。
   - 屏幕截图：上传 `images/edge/screenshot-1..5-1280x800.jpg`（1280×800 JPG，Edge 支持 JPG/PNG，最多 6 张）。如需小宣传图，也可把 `images/chrome/promo-small-440x280.jpg` 传上。
   - 简短说明、详细说明与搜索词：复制 `listing/listing.zh-CN.md` 里专门的 Edge 简短说明（≤256 字符）与 Edge 长描述（≤3,000 字符）文本块；英文标签页复制 `listing/listing.en.md` 中对应 Edge 版本。不要把 Chrome 16,000 字符的超长详细说明原样粘进 Edge 长描述框（Edge 上限更短），本文档已单独准备 ≤3,000 字符的 Edge 专版。
5. **提交认证（Submit for certification）**：进入「审核 / Review」页面，在 **认证说明 / Notes for certification** 文本框中粘贴：
   - `listing/permissions-justification.md` 中各权限的英文理由 + `host permissions` 英文理由 + `Remote code` 英文说明（合并粘贴，向审核员说明为何需要宽主机权限与无远程代码）。
   - 加一句测试提示（已在上文隐私文档写好）：大部分公开页面增强无需登录即可测试；写账户功能（如批量点赞）默认关闭。
   - 点击「发布 / Publish」（提交认证）。审核通过后 Edge 默认自动上架（也可在 Availability 里调整）。

---

## 5. 进阶：用 API 自动发布后续版本（适合 CI）

首次上架的条目创建与认证材料填写必须在网页后台完成（两家 API 都不支持从零创建带商店资料的新条目）。拿到 `Extension ID`（Chrome）和 `Product ID`（Edge）后，后续新版本可全自动「上传 zip → 提交审核」。

### Chrome Web Store Publish API v2

需要凭据（建议放 CI Secret，不写进代码库）：

| 环境变量 | 获取方式 |
| --- | --- |
| `CWS_PUBLISHER_ID` | Chrome 开发者控制台 → 设置 → 开发者 ID / Publisher ID（新控制台界面显示为 Publisher ID） |
| `CWS_EXTENSION_ID` | 首次网页上传后得到的 32 位扩展 ID |
| `CWS_CLIENT_ID` / `CWS_CLIENT_SECRET` | Google Cloud OAuth 客户端（启用 Chrome Web Store API，授权 scope `https://www.googleapis.com/auth/chromewebstore`） |
| `CWS_REFRESH_TOKEN` | 用上述 OAuth 客户端走一次授权码流程获得的 refresh token |

调用链（Bun/Node 均可直接 `fetch`）：
1. 用 `refresh_token` 向 `https://oauth2.googleapis.com/token` 换 `access_token`。
2. 上传草稿包：`POST https://chromewebstore.googleapis.com/upload/v2/publishers/${CWS_PUBLISHER_ID}/items/${CWS_EXTENSION_ID}:upload`（Header `Authorization: Bearer ...`，`Content-Type: application/zip`，body 为 zip 二进制）。
3. 查询上传状态（可选）：`GET .../v2/publishers/{publisherId}/items/{itemId}:fetchStatus` 直至草稿处理完成。
4. 提交审核：`POST https://chromewebstore.googleapis.com/v2/publishers/${CWS_PUBLISHER_ID}/items/${CWS_EXTENSION_ID}:publish`（body 可传 `{"target":"default"}` 或默认发布通道）。

> 注：Google 旧版 `https://www.googleapis.com/upload/chromewebstore/v1.1/...` 接口逐步迁移到上述 `chromewebstore.googleapis.com/v2` 接口，接入 CI 时以 Google 官方最新文档「Chrome Web Store Publish API」为准。

### Microsoft Edge Add-ons Publish API（v1.1）

需要凭据：

| 环境变量 | 获取方式 |
| --- | --- |
| `EDGE_PRODUCT_ID` | Partner Center 该扩展的产品 GUID |
| `EDGE_CLIENT_ID` | Partner Center → 设置 → 开发者设置 → API 凭据中创建的 Azure AD 应用 Client ID（需勾选 Edge 扩展 API 权限） |
| `EDGE_API_ACCESS_TOKEN`（或 refresh token 三件套） | Partner Center 开发者 API 页面生成的 API 访问令牌（或由其 refresh token 刷新获得） |

调用链：
1. 创建新提交：`POST https://api.addons.microsoft.com/v1/products/${EDGE_PRODUCT_ID}/submissions`（Header `Authorization: Bearer <token>`），拿到 `submissionId`。
2. 上传包草稿：`POST https://api.addons.microsoft.com/v1/products/${EDGE_PRODUCT_ID}/submissions/${submissionId}/packages`（`Content-Type: application/zip`，body 为 zip），轮询 `GET .../packages` 直到 `status: Succeeded`。
3. 提交发布：`POST https://api.addons.microsoft.com/v1/products/${EDGE_PRODUCT_ID}/submissions/${submissionId}/publish`。

---

## 6. 「开启线上发布流程」还差哪些外部输入（必须如实说明）

本地已经把上架准备推进到「**包已打好并在 Chrome/Edge 实测通过、所有图片与文案可直接粘贴上传**」的状态。但以下 4 项外部信息/账号权限不在本地，必须您提供或确认后才能真正提交到商店服务器：

1. **商店后台账号与登录方式**（二选一）：
   - 方式 A（推荐、最省事）：您在本机浏览器登录好 Chrome Web Store 开发者后台与 Microsoft Partner Center，然后告诉我一声，我可以使用本机已登录浏览器帮您进入后台、上传 zip、填好文案和权限说明、上传图片素材（最后点击「提交审核」前把页面给您过目确认）。
   - 方式 B（CI/API）：提供第 5 节的环境变量凭据，我写脚本自动上传并提交。
2. **已部署且可公开访问的隐私政策 URL**：建议先把 `privacy/privacy-policy.html` 上传到 `steamplus.cn`（或确认您已有的隐私政策页面地址）后再填，否则两店初审都会直接驳回。
3. **首次条目草稿的创建与 ID**：首次发布需要您账号下的商店条目（Extension ID / Product ID）；若选方式 A，我可以代您在后台创建首个草稿条目。
4. **两个合规声明的确认**：①欧盟 DSA「交易者 / 非交易者」声明选哪个；②是否公开上架（Public）与目标地区（默认建议全公开免费）。
