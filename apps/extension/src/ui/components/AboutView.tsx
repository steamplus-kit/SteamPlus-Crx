import { aggregateAuthors } from '@steamplus/core';
import { Button } from '@ui-sdk/solid/button';
import { For, createMemo, createSignal, useContext } from 'solid-js';
import { UiIcon } from '../icons.tsx';
import { ExtensionContext } from '../store.ts';

export function AboutView() {
  const app = useContext(ExtensionContext);
  const [copied, setCopied] = createSignal(false);
  const authors = createMemo(() => aggregateAuthors(app.registry));
  const counts = createMemo(() => ({ m: app.registry.modules.length, f: app.registry.features.length }));
  const licenses = createMemo(() =>
    [...new Set((app.registry.modules || []).map((m) => m.license || 'MIT'))].join(' · '),
  );
  const diagJson = createMemo(() => {
    app.rev();
    return JSON.stringify(app.diagDump(), null, 2);
  });

  function formatModules(ids: string[]): string {
    return ids
      .map((id) => app.t(`module.${id}.name`))
      .join(app.lang() === 'en-US' ? ', ' : '、');
  }

  async function copyDiagnostics() {
    try {
      await navigator.clipboard.writeText(diagJson());
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch (_) {
      /* clipboard unavailable */
    }
  }

  return (
    <div id="about" class="flex flex-col gap-5">
      <section class="about-card about-hero grid grid-cols-1 items-center gap-6 overflow-hidden rounded-2xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-6 md:grid-cols-[1fr_240px]">
        <div class="flex flex-col gap-3">
          <div class="text-[11px] font-bold tracking-widest text-[var(--sp-accent)] uppercase">
            STEAMPLUS CRX · v{app.VERSION}
          </div>
          <h2 class="m-0 text-2xl font-bold tracking-tight text-[var(--sp-text)]">
            SteamPlus <span class="font-normal text-[var(--sp-text-muted)]">CRX</span>
          </h2>
          <p class="m-0 text-[13px] leading-relaxed text-[var(--sp-text-muted)]">
            {app.t('ui.brand.slogan', counts())}
          </p>
          <div class="flex flex-wrap gap-2 pt-1">
            <span class="rounded-full border border-[var(--sp-border)] bg-[var(--sp-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--sp-text-muted)]">
              {app.t('ui.brand.tag1')}
            </span>
            <span class="rounded-full border border-[var(--sp-border)] bg-[var(--sp-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--sp-text-muted)]">
              {app.t('ui.brand.tag2', counts())}
            </span>
            <span class="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 [[data-theme=dark]_&]:text-emerald-400">
              {app.t('ui.brand.tag3')}
            </span>
          </div>
          <div class="flex flex-col gap-2 pt-1">
            <span class="text-xs font-medium text-[var(--sp-text-muted)]">{app.t('ui.about.officialSites')}</span>
            <div class="flex flex-wrap gap-2.5">
              <a
                href="https://steamplus.cn"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 rounded-xl border border-[var(--sp-border-strong)] bg-[var(--sp-accent-soft)] px-3 py-2 text-xs font-semibold text-[var(--sp-accent)] no-underline transition-colors hover:border-[var(--sp-accent)] hover:no-underline"
              >
                <span>{app.t('ui.about.siteSteamPlus')}</span>
                <span class="font-mono text-[11px] font-normal text-[var(--sp-text-muted)]">steamplus.cn</span>
                <UiIcon name="external" size={12} />
              </a>
              <a
                href="https://steamkit.cn"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 rounded-xl border border-[var(--sp-border-strong)] bg-[var(--sp-accent-soft)] px-3 py-2 text-xs font-semibold text-[var(--sp-accent)] no-underline transition-colors hover:border-[var(--sp-accent)] hover:no-underline"
              >
                <span>{app.t('ui.about.siteSteamKit')}</span>
                <span class="font-mono text-[11px] font-normal text-[var(--sp-text-muted)]">steamkit.cn</span>
                <UiIcon name="external" size={12} />
              </a>
            </div>
          </div>
          <div class="text-xs text-[var(--sp-text-dim)]">{app.t('ui.brand.credit')}</div>
        </div>
        <div class="overflow-hidden rounded-xl border border-[var(--sp-border)] shadow-md">
          <img src="/icons/brand-full-v5.jpg" alt="SteamPlus" class="block h-auto w-full object-cover" />
        </div>
      </section>

      <section class="about-card rounded-2xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-5">
        <h3 class="m-0 mb-3.5 text-sm font-semibold text-[var(--sp-text)]">SteamPlus CRX</h3>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div class="rounded-xl border border-[var(--sp-border)] bg-[var(--sp-subtle)] p-3.5">
            <div class="text-xs text-[var(--sp-text-muted)]">{app.t('ui.about.version')}</div>
            <div class="mt-1 text-sm font-semibold text-[var(--sp-text)]">v{app.VERSION} · schema {app.registry.schema}</div>
          </div>
          <div class="rounded-xl border border-[var(--sp-border)] bg-[var(--sp-subtle)] p-3.5">
            <div class="text-xs text-[var(--sp-text-muted)]">{app.t('ui.about.license')}</div>
            <div class="mt-1 text-sm font-semibold text-emerald-700 [[data-theme=dark]_&]:text-emerald-400">{licenses()}</div>
          </div>
          <div class="rounded-xl border border-[var(--sp-border)] bg-[var(--sp-subtle)] p-3.5">
            <div class="text-xs text-[var(--sp-text-muted)]">Registry</div>
            <div class="mt-1 text-sm font-semibold text-[var(--sp-text)]">
              {app.registry.features.length} features · {app.registry.modules.length} modules · {app.registry.pages.length} pages
            </div>
          </div>
        </div>
      </section>

      <section class="about-card rounded-2xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-5">
        <div class="mb-3 flex items-center justify-between gap-2">
          <h3 class="m-0 text-sm font-semibold text-[var(--sp-text)]">{app.t('ui.about.authors')}</h3>
          <span class="text-xs text-[var(--sp-text-muted)]">{authors().length} contributors</span>
        </div>
        <div class="overflow-x-auto rounded-xl border border-[var(--sp-border)]">
          <table class="authors w-full border-collapse text-left text-xs">
            <thead>
              <tr class="border-b border-[var(--sp-border)] bg-[var(--sp-subtle)] text-[var(--sp-text-muted)]">
                <th class="px-3.5 py-2.5 font-semibold">{app.t('ui.modAuthors')}</th>
                <th class="px-3.5 py-2.5 font-semibold whitespace-nowrap">{app.t('ui.about.colCount')}</th>
                <th class="px-3.5 py-2.5 font-semibold">{app.t('ui.about.colModules')}</th>
                <th class="px-3.5 py-2.5 font-semibold whitespace-nowrap">{app.t('ui.about.license')}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--sp-border)]">
              <For each={authors()}>
                {(row) => (
                  <tr class="hover:bg-[var(--sp-subtle)]">
                    <td class="px-3.5 py-2.5 font-semibold whitespace-nowrap text-[var(--sp-text)]">{row.author}</td>
                    <td class="px-3.5 py-2.5 font-mono text-[var(--sp-text)]">{row.features}</td>
                    <td class="px-3.5 py-2.5 text-[var(--sp-text-muted)]">{formatModules(row.modules)}</td>
                    <td class="px-3.5 py-2.5 text-emerald-700 whitespace-nowrap [[data-theme=dark]_&]:text-emerald-400">{row.license || 'MIT'}</td>
                  </tr>
                )}
              </For>
            </tbody>
          </table>
        </div>
        <p class="mt-3 mb-0 text-xs text-[var(--sp-text-dim)]">{app.t('ui.about.licenseNote')}</p>
      </section>

      <section class="about-card rounded-2xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-5">
        <div class="mb-3 flex items-center justify-between gap-3">
          <h3 class="m-0 text-sm font-semibold text-[var(--sp-text)]">{app.t('ui.about.diagnostics')}</h3>
          <Button class="h-7 px-3 text-xs" onClick={copyDiagnostics}>
            <span>{copied() ? '✓ Copied' : 'Copy JSON'}</span>
          </Button>
        </div>
        <pre class="m-0 max-h-56 overflow-auto rounded-xl border border-[var(--sp-border)] bg-[var(--sp-subtle)] p-3.5 font-mono text-[11px] leading-relaxed text-[var(--sp-text-muted)]">
          {diagJson()}
        </pre>
      </section>
    </div>
  );
}
