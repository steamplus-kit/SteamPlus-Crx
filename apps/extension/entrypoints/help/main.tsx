import { render } from '@solidjs/web';
import { EXTERNAL_MODULES } from '@steamplus/core';
import { Button } from '@ui-sdk/solid/button';
import { Switch, SwitchThumb } from '@ui-sdk/solid/switch';
import { For, createMemo, useContext } from 'solid-js';
import { UiIcon } from '../../src/ui/icons.tsx';
import { ExtensionContext, createExtensionApp } from '../../src/ui/store.ts';
import '../../src/ui/styles.css';

const HELP_COPY = {
  zh: {
    page: '帮助',
    openSettings: '打开设置中心',
    overview: '功能点总览',
    scale: '当前规模',
    overviewLine: (mods: number, feats: number, pages: number, on: number) =>
      `${mods} 个模块 · ${feats} 项功能点 · ${pages} 类页面 · 当前已开启 ${on} 项`,
    defaultOff: '默认关闭的模块',
    switches: '开关与生效机制',
    switchItems: [
      '每个功能点独立开关，模块头提供三态总开关；页内 HUD 只读，开关统一在设置中心或弹窗操作。',
      '脚本按「链」动态注册：某条链的功能点全部关闭时该链不注册，刷新页面后 0 字节注入。',
      '标「需刷新」的功能点会改动页面结构，开关后需刷新页面才完全生效；页内提示卡、HUD、设置页横幅与工具栏角标会同步提示。',
      '浏览器不允许卸载已注入页面的脚本，因此关闭时先即时隐藏 UI，刷新后彻底停用。',
    ],
    external: '外部脚本库（独立仓库）',
    externalIntro:
      '以下脚本由原作者 oXnMe 独立维护，扩展在构建期从各自仓库拉取并锁定指纹（内置版本随构建固定）；问题反馈与更新请前往对应仓库。',
    colScript: '脚本',
    colAuthor: '作者',
    colLicense: '许可',
    colRepo: '仓库',
    colDefault: '默认',
    colRisk: '风险',
    on: '开启',
    off: '关闭',
    riskWrite: '写入账户',
    riskNormal: '只读',
    externalNote:
      '「杉果平台增强」来自组织上游仓库 steam-scriptcat-scripts，默认开启；其余模块来源见「关于」页与仓库 NOTICE。',
    risk: '账号写操作与外部服务',
    riskIntro:
      '下列功能点会修改你的 Steam 账户或市场挂单数据，其中部分默认开启。请确认脚本行为，并关闭不需要的项：',
    riskAsf:
      'Steam 整理助手可连接本机 ASF IPC（形如 http://127.0.0.1:1242）挂时长与移出库，地址与密码由你自行填写。',
    riskHub: '收藏夹管理器与笔记管理器需要自建 Hub 服务才能读写 Steam 客户端本地数据。',
    privacy: '许可与隐私',
    privacyItems: [
      '本仓自有代码为 MIT；家庭库模块按上游脚本原始许可 GPL-3.0 分发，因此整个扩展包以 GPL-3.0 提供。每个功能点的作者与来源见「关于」页与仓库 NOTICE。',
      '跨域请求由扩展后台代理；仅在脚本需要的登录域（Steam、杉果、Givee / GamesForFarm）附带 Cookie。',
      '脚本写入的敏感配置（API Key、令牌、密码等）会在页面脚本运行前从页面 localStorage 移除，页面脚本读不到。',
      '扩展自身不收集、不上传用户数据；第三方脚本自身的数据请求以其仓库说明为准。',
    ],
    faq: '常见问题',
    faqItems: [
      ['改了开关但页面没变化？', '标「需刷新」的功能点需要刷新页面；链级功能关闭后刷新即 0 注入。'],
      ['外部脚本会随扩展自动更新吗？', '不会。扩展内置的是构建期锁定的版本，更新需升级扩展或等待下一次构建。'],
      ['为什么有些模块默认关闭？', '外部脚本、展柜上传器、需要自建服务或属于第三方归档的模块默认关闭，需手动开启。'],
      ['HUD 上的数字是什么？', '本页已开启的功能点数与已加载数；点击可查看各功能点状态。'],
    ] as const,
    build: '版本与构建',
  },
  en: {
    page: 'Help',
    openSettings: 'Open settings',
    overview: 'Feature overview',
    scale: 'Current scale',
    overviewLine: (mods: number, feats: number, pages: number, on: number) =>
      `${mods} modules · ${feats} features · ${pages} page rules · ${on} enabled now`,
    defaultOff: 'Modules off by default',
    switches: 'How switches work',
    switchItems: [
      'Every feature has its own switch and each module header offers a tri-state master switch. The in-page HUD is read-only; manage switches in Settings or the popup.',
      'Scripts are registered per chain: when all features of a chain are off, the chain is not registered and nothing is injected after a reload.',
      'Features tagged "Reload" restructure the page and fully apply after a reload; the in-page card, HUD, settings banner and toolbar badge all prompt for it.',
      'Browsers cannot unload already-injected scripts, so turning a feature off hides its UI immediately and stops it completely after a reload.',
    ],
    external: 'External script library (independent repos)',
    externalIntro:
      'These scripts are maintained independently by oXnMe. The extension fetches them at build time and pins their fingerprint; report issues and updates in their respective repositories.',
    colScript: 'Script',
    colAuthor: 'Author',
    colLicense: 'License',
    colRepo: 'Repository',
    colDefault: 'Default',
    colRisk: 'Risk',
    on: 'on',
    off: 'off',
    riskWrite: 'writes to account',
    riskNormal: 'read-only',
    externalNote:
      'Sonkwo Platform Enhancer comes from the upstream scripts repository and is on by default; other sources are listed on the About tab and in NOTICE.',
    risk: 'Account writes & external services',
    riskIntro:
      'The following features modify your Steam account or market data, and some are on by default. Review their behavior and turn off what you do not need:',
    riskAsf:
      'Steam Tidy can connect to a local ASF IPC endpoint (such as http://127.0.0.1:1242) to idle demos and remove items; you supply the address and password.',
    riskHub: 'Collection Manager and Notes Manager require a self-hosted Hub service to read and write local Steam client data.',
    privacy: 'License & privacy',
    privacyItems: [
      "This project's own code is MIT; the family module keeps its upstream GPL-3.0 license, so the packaged extension is offered under GPL-3.0. Per-feature authors and sources are listed on the About tab and in NOTICE.",
      'Cross-origin requests go through the extension background and carry cookies only for login domains the scripts require (Steam, Sonkwo, Givee / GamesForFarm).',
      'Sensitive settings written by scripts (API keys, tokens, passwords) are removed from page localStorage before page scripts run.',
      'The extension itself neither collects nor uploads user data; third-party scripts follow their own repositories.',
    ],
    faq: 'FAQ',
    faqItems: [
      ['I toggled a switch but nothing changed?', 'Features tagged "Reload" need a page reload; chain-level features stop injecting after a reload.'],
      ['Do external scripts auto-update with the extension?', 'No. The bundled version is pinned at build time; update the extension or wait for the next build.'],
      ['Why are some modules off by default?', 'External scripts, the showcase uploader, modules requiring a self-hosted service, and archived third-party scripts stay off until enabled.'],
      ['What do the HUD numbers mean?', 'Enabled and loaded features on the current page; click the pill to inspect each feature.'],
    ] as const,
    build: 'Version & build',
  },
};

function repoLabel(url: string): string {
  if (!url) return '—';
  return url.replace(/^https?:\/\/(www\.)?github\.com\//, '').replace(/\/+$/, '');
}

function HelpInner() {
  const app = useContext(ExtensionContext);
  const L = createMemo(() => (app.lang() === 'en-US' ? HELP_COPY.en : HELP_COPY.zh));

  const enabledCount = createMemo(() => {
    app.rev();
    return app.registry.features.filter((f) => app.isFeatureOn(f.id)).length;
  });

  const defaultOffModules = createMemo(() =>
    app.registry.modules.filter((m) => {
      const fs = app.registry.features.filter((f) => f.module === m.id);
      return fs.length > 0 && fs.every((f) => f.default === false);
    }),
  );

  const externalRows = createMemo(() =>
    EXTERNAL_MODULES.map((id) => {
      const m = app.registry.modules.find((x) => x.id === id);
      if (!m) return null;
      const fs = app.registry.features.filter((f) => f.module === id);
      const writes = fs.some((f) => f.risk === 'account-write' || f.risk === 'market-write');
      const dfltOff = fs.length > 0 && fs.every((f) => f.default === false);
      return { id, mod: m, writes, dfltOff };
    }).filter((x): x is NonNullable<typeof x> => Boolean(x)),
  );

  const riskyFeatures = createMemo(() =>
    app.registry.features.filter((f) => f.risk === 'account-write' || f.risk === 'market-write'),
  );

  return (
    <div class="min-h-screen bg-[var(--sp-bg)] text-[var(--sp-text)]">
      <div class="mx-auto flex max-w-5xl flex-col gap-5 px-4 py-6 sm:px-6">
        <header class="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--sp-border)] bg-[var(--sp-card)] px-5 py-4">
          <div class="flex items-center gap-3">
            <img src="/icons/mark.svg" alt="SteamPlus" class="size-8 rounded-lg" />
            <div>
              <div class="flex items-center gap-2">
                <h1 id="title" class="m-0 text-lg font-bold tracking-tight">
                  {app.t('ui.settings.title')} · {L().page}
                </h1>
                <span id="extVer" class="rounded-md border border-[var(--sp-border)] bg-[var(--sp-subtle)] px-2 py-0.5 font-mono text-xs text-[var(--sp-text-muted)]">
                  v{app.VERSION}
                </span>
              </div>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <Button class="h-8 px-2.5 text-xs" onClick={() => app.toggleTheme()}>
              <UiIcon name={app.theme() === 'light' ? 'moon' : 'sun'} size={15} />
            </Button>
            <Button class="h-8 px-3 text-xs" onClick={() => app.toggleLang()}>
              <span>{app.lang() === 'en-US' ? '中文' : 'English'}</span>
            </Button>
            <Button class="h-8 px-3 text-xs font-medium" onClick={() => app.openSettings()}>
              <span>{L().openSettings}</span>
            </Button>
          </div>
        </header>

        <div id="help" class="flex flex-col gap-4">
          <section class="about-card rounded-2xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-5">
            <h3 class="m-0 mb-3 text-sm font-semibold">{L().overview}</h3>
            <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div class="rounded-xl border border-[var(--sp-border)] bg-[var(--sp-subtle)] p-3.5">
                <div class="text-xs text-[var(--sp-text-muted)]">{L().scale}</div>
                <div class="mt-1 text-sm font-semibold">
                  {L().overviewLine(
                    app.registry.modules.length,
                    app.registry.features.length,
                    app.registry.pages.length,
                    enabledCount(),
                  )}
                </div>
              </div>
              <div class="rounded-xl border border-[var(--sp-border)] bg-[var(--sp-subtle)] p-3.5">
                <div class="text-xs text-[var(--sp-text-muted)]">{L().defaultOff}</div>
                <div class="mt-1.5 flex flex-wrap gap-1.5">
                  <For each={defaultOffModules()}>
                    {(m) => (
                      <span class="rounded-md border border-[var(--sp-border)] bg-[var(--sp-card)] px-2 py-0.5 text-xs">
                        {app.t(`module.${m.id}.name`)}
                      </span>
                    )}
                  </For>
                </div>
              </div>
            </div>
          </section>

          <section class="about-card rounded-2xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-5">
            <h3 class="m-0 mb-3 text-sm font-semibold">{L().switches}</h3>
            <ul class="m-0 flex list-disc flex-col gap-2 pl-5 text-xs leading-relaxed text-[var(--sp-text-muted)]">
              <For each={L().switchItems}>{(item) => <li>{item}</li>}</For>
            </ul>
          </section>

          <section class="about-card rounded-2xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-5">
            <h3 class="m-0 mb-2 text-sm font-semibold">{L().external}</h3>
            <p class="mt-0 mb-3 text-xs text-[var(--sp-text-muted)]">{L().externalIntro}</p>
            <div class="overflow-x-auto rounded-xl border border-[var(--sp-border)]">
              <table class="authors w-full border-collapse text-left text-xs">
                <thead>
                  <tr class="border-b border-[var(--sp-border)] bg-[var(--sp-subtle)] text-[var(--sp-text-muted)]">
                    <th class="px-3.5 py-2.5 font-semibold">{L().colScript}</th>
                    <th class="px-3.5 py-2.5 font-semibold">{L().colAuthor}</th>
                    <th class="px-3.5 py-2.5 font-semibold">{L().colLicense}</th>
                    <th class="px-3.5 py-2.5 font-semibold">{L().colRepo}</th>
                    <th class="px-3.5 py-2.5 font-semibold">{L().colDefault}</th>
                    <th class="px-3.5 py-2.5 font-semibold">{L().colRisk}</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-[var(--sp-border)]">
                  <For each={externalRows()}>
                    {(row) => (
                      <tr class="hover:bg-[var(--sp-subtle)]">
                        <td class="px-3.5 py-2.5 font-semibold">{app.t(`module.${row.id}.name`)}</td>
                        <td class="px-3.5 py-2.5">{row.mod.authors.join(' · ')}</td>
                        <td class="px-3.5 py-2.5 text-emerald-400">{row.mod.license || 'MIT'}</td>
                        <td class="px-3.5 py-2.5">
                          <a
                            href={row.mod.sourceUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            class="inline-flex items-center gap-1 text-[var(--sp-accent)] hover:underline"
                          >
                            <span>{repoLabel(row.mod.sourceUrl)}</span>
                            <UiIcon name="external" size={11} />
                          </a>
                        </td>
                        <td class="px-3.5 py-2.5">{row.dfltOff ? L().off : L().on}</td>
                        <td class="px-3.5 py-2.5">
                          <span
                            class={[
                              'rounded-full px-2 py-0.5 text-[11px] font-medium',
                              {
                                'bg-rose-500/14 text-rose-400': row.writes,
                                'bg-emerald-500/12 text-emerald-400': !row.writes,
                              },
                            ]}
                          >
                            {row.writes ? L().riskWrite : L().riskNormal}
                          </span>
                        </td>
                      </tr>
                    )}
                  </For>
                </tbody>
              </table>
            </div>
            <p class="mt-3 mb-0 text-xs text-[var(--sp-text-dim)]">{L().externalNote}</p>
          </section>

          <section class="about-card rounded-2xl border border-rose-500/25 bg-[var(--sp-card)] p-5">
            <div class="mb-2 flex items-center gap-2">
              <UiIcon name="shield" size={17} class="text-rose-400" />
              <h3 class="m-0 text-sm font-semibold">{L().risk}</h3>
            </div>
            <p class="mt-0 mb-3 text-xs text-[var(--sp-text-muted)]">{L().riskIntro}</p>
            <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <For each={riskyFeatures()}>
                {(f) => (
                  <div class="flex items-center justify-between gap-3 rounded-xl border border-[var(--sp-border)] bg-[var(--sp-subtle)] px-3 py-2">
                    <div class="min-w-0">
                      <div class="truncate text-xs font-semibold text-[var(--sp-text)]">
                        {app.t(`module.${f.module}.name`)} · {app.t(`feature.${f.id}.name`)}
                      </div>
                      <div class="truncate text-[11px] text-[var(--sp-text-muted)]">
                        {app.t(`feature.${f.id}.desc`)}
                      </div>
                    </div>
                    <Switch
                      aria-label={app.t(`feature.${f.id}.name`)}
                      checked={app.isFeatureOn(f.id)}
                      onCheckedChange={(next) => app.setFeature(f.id, next)}
                    >
                      <SwitchThumb />
                    </Switch>
                  </div>
                )}
              </For>
            </div>
            <div class="mt-3 flex flex-col gap-1 text-xs text-[var(--sp-text-dim)]">
              <p class="m-0">{L().riskAsf}</p>
              <p class="m-0">{L().riskHub}</p>
            </div>
          </section>

          <section class="about-card rounded-2xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-5">
            <h3 class="m-0 mb-3 text-sm font-semibold">{L().privacy}</h3>
            <ul class="m-0 flex list-disc flex-col gap-2 pl-5 text-xs leading-relaxed text-[var(--sp-text-muted)]">
              <For each={L().privacyItems}>{(item) => <li>{item}</li>}</For>
            </ul>
          </section>

          <section class="about-card rounded-2xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-5">
            <h3 class="m-0 mb-3 text-sm font-semibold">{L().faq}</h3>
            <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
              <For each={L().faqItems}>
                {([q, a]) => (
                  <div class="rounded-xl border border-[var(--sp-border)] bg-[var(--sp-subtle)] p-3.5">
                    <div class="text-xs font-semibold text-[var(--sp-text)]">{q}</div>
                    <div class="mt-1 text-xs leading-relaxed text-[var(--sp-text-muted)]">{a}</div>
                  </div>
                )}
              </For>
            </div>
          </section>

          <section class="about-card flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-5">
            <div>
              <h3 class="m-0 text-sm font-semibold">{L().build}</h3>
              <div class="mt-1 font-mono text-xs text-[var(--sp-text-muted)]">
                v{app.VERSION} · schema {app.registry.schema} · {app.registry.modules.length} / {app.registry.features.length} / {app.registry.pages.length}
              </div>
            </div>
            <Button class="h-8 px-3.5 text-xs font-medium" onClick={() => app.openSettings()}>
              <span>{L().openSettings}</span>
            </Button>
          </section>
        </div>
      </div>
    </div>
  );
}

function HelpRoot() {
  const app = createExtensionApp({ needUrl: false });
  return (
    <ExtensionContext value={app}>
      <HelpInner />
    </ExtensionContext>
  );
}

render(() => <HelpRoot />, document.getElementById('root')!);
