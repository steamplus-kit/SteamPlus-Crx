import { render } from '@solidjs/web';
import { buildGroups, buildPageView, filterSettingsGroups } from '@steamplus/core';
import { Button } from '@ui-sdk/solid/button';
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/solid/collapsible';
import { Input, InputClear, InputGroup } from '@ui-sdk/solid/input';
import { For, Show, createMemo, createSignal, useContext } from 'solid-js';
import { ModuleSection } from '../../src/ui/components/ModuleSection.tsx';
import { ReloadBanner } from '../../src/ui/components/ReloadBanner.tsx';
import { UpdateBanner } from '../../src/ui/components/UpdateNotice.tsx';
import { PageIconBox, UiIcon } from '../../src/ui/icons.tsx';
import { ExtensionContext, createExtensionApp } from '../../src/ui/store.ts';
import '../../src/ui/styles.css';

function PopupInner() {
  const app = useContext(ExtensionContext);
  const [query, setQuery] = createSignal('');
  const [otherOpen, setOtherOpen] = createSignal(false);
  const [manualOpen, setManualOpen] = createSignal<Record<string, boolean>>({});

  const pageView = createMemo(() => {
    app.rev();
    app.lang();
    const p = app.activePage();
    return buildPageView({
      registry: app.registry,
      flags: app.flags,
      gate: app.gate,
      pageId: p ? p.id : null,
      t: (k, v) => app.t(k, v),
    });
  });

  const filteredGroups = createMemo(() =>
    filterSettingsGroups(pageView().groups, query(), (k) => app.t(k)),
  );

  const otherGroups = createMemo(() => {
    app.rev();
    app.lang();
    const p = app.activePage();
    if (!p) return [];
    const curIds = new Set(pageView().groups.map((g) => g.id));
    const rest = app.registry.features.filter((f) => !curIds.has(f.module));
    const groups = buildGroups({
      registry: app.registry,
      flags: app.flags,
      gate: app.gate,
      features: rest,
      t: (k, v) => app.t(k, v),
    });
    return filterSettingsGroups(groups, query(), (k) => app.t(k));
  });

  const enabledCount = () => app.scopeStats()?.enabled ?? pageView().enabled;
  const loadedCount = () => app.scopeStats()?.loaded ?? pageView().loaded;

  function isGroupOpen(id: string, defaultClosed: boolean): boolean {
    if (query().trim()) return true;
    const m = manualOpen();
    if (m[id] !== undefined) return m[id];
    if (defaultClosed) return false;
    if (pageView().groups.length > 3) return false;
    return !app.isCollapsed(id);
  }

  function setGroupOpen(id: string, open: boolean) {
    setManualOpen((prev) => ({ ...prev, [id]: open }));
    app.toggleCollapse(id);
  }

  return (
    <main class="flex h-[580px] w-[400px] flex-col bg-[var(--sp-bg)] text-[var(--sp-text)]">
      <header class="flex shrink-0 items-center justify-between gap-2 border-b border-[var(--sp-border)] bg-[var(--sp-surface)] px-3.5 py-2.5">
        <div class="flex min-w-0 items-center gap-2">
          <img src="/icons/mark.svg" alt="SteamPlus" class="size-6 shrink-0 rounded-md" />
          <span id="title" class="truncate text-sm font-bold tracking-tight">
            SteamPlus
          </span>
          <span id="extVer" class="rounded-md border border-[var(--sp-border)] bg-[var(--sp-subtle)] px-1.5 py-0.5 font-mono text-[10.5px] text-[var(--sp-text-muted)]">
            v{app.VERSION}
          </span>
        </div>
        <div class="flex shrink-0 items-center gap-1">
          <Button
            class="h-7 px-2 text-xs"
            onClick={() => app.toggleTheme()}
            title={app.theme() === 'light' ? 'Dark' : 'Light'}
          >
            <UiIcon name={app.theme() === 'light' ? 'moon' : 'sun'} size={14} />
          </Button>
          <Button id="openHelp" class="h-7 px-2 text-xs" onClick={() => app.openHelp()}>
            <span>{app.t('ui.help.open')}</span>
          </Button>
          <Button id="openSettings" class="h-7 px-2.5 text-xs" onClick={() => app.openSettings()}>
            <span>{app.t('ui.common.settings')}</span>
          </Button>
        </div>
      </header>

      <div class="flex shrink-0 flex-col gap-2 border-b border-[var(--sp-border)] bg-[var(--sp-surface)]/60 px-3.5 py-2.5">
        <div id="curPage" class="flex items-center justify-between gap-2">
          <div class="flex min-w-0 items-center gap-2">
            <Show
              when={app.activePage()}
              fallback={<PageIconBox pageId="store.home" boxPx={28} iconPx={16} />}
            >
              {(p) => <PageIconBox pageId={p().id} domain={p().domain} boxPx={28} iconPx={16} />}
            </Show>
            <div class="min-w-0">
              <div class="truncate text-xs font-semibold text-[var(--sp-text)]">
                {pageView().pageName}
              </div>
              <div class="truncate text-[11px] text-[var(--sp-text-muted)]">
                <Show
                  when={app.activePage()}
                  fallback={<span>{app.t('ui.popup.unmatched', { n: pageView().total })}</span>}
                >
                  <span>{app.t('ui.popup.currentPage')}</span>
                </Show>
              </div>
            </div>
          </div>
          <span class="shrink-0 rounded-full border border-sky-500/25 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-600 [[data-theme=dark]_&]:text-sky-400">
            {app.t('ui.popup.count', { n: enabledCount(), m: loadedCount() })}
          </span>
        </div>

        <ReloadBanner />
        <UpdateBanner />

        <InputGroup class="w-full">
          <UiIcon name="search" size={14} class="text-[var(--sp-text-dim)]" />
          <Input
            type="search"
            aria-label={app.t('ui.common.search')}
            placeholder={app.t('ui.common.search')}
            value={query()}
            onValueChange={(v) => setQuery(v)}
          />
          <InputClear aria-label="Clear">
            <UiIcon name="close" size={12} />
          </InputClear>
        </InputGroup>
      </div>

      <div id="list" class="flex-1 overflow-y-auto px-3 py-2.5">
        <div class="flex flex-col gap-2">
          <Show
            when={filteredGroups().length > 0}
            fallback={
              <div class="rounded-xl border border-[var(--sp-border)] bg-[var(--sp-card)] px-4 py-8 text-center text-xs text-[var(--sp-text-muted)]">
                {app.t('ui.empty.search')}
              </div>
            }
          >
            <For each={filteredGroups()}>
              {(group) => (
                <ModuleSection
                  group={group}
                  compact
                  open={isGroupOpen(group.id, false)}
                  onOpenChange={(next) => setGroupOpen(group.id, next)}
                  onToggleModule={(mid) => app.toggleModule(mid)}
                  onToggleFeature={(fid, val) => app.setFeature(fid, val)}
                />
              )}
            </For>
          </Show>

          <Show when={Boolean(app.activePage()) && otherGroups().length > 0}>
            <Collapsible
              open={Boolean(query().trim()) || otherOpen()}
              onOpenChange={(next) => setOtherOpen(next)}
              class="mt-1 rounded-xl border border-dashed border-[var(--sp-border)] bg-[var(--sp-surface)]/40"
            >
              <CollapsibleTrigger class="sp-collapsible-trigger flex items-center justify-between px-3 py-2 text-xs font-medium text-[var(--sp-text-muted)]">
                <span class="flex items-center gap-2">
                  <span>{app.lang() === 'en-US' ? 'Other page modules' : '其他页面模块'}</span>
                  <span class="rounded-full bg-[var(--sp-subtle)] px-2 py-0.5 text-[10.5px]">
                    {otherGroups().length}
                  </span>
                </span>
                <span class={['transition-transform duration-150', { 'rotate-90': Boolean(query().trim()) || otherOpen() }]}>
                  <UiIcon name="chevron" size={13} />
                </span>
              </CollapsibleTrigger>
              <CollapsiblePanel>
                <div class="flex flex-col gap-2 border-t border-[var(--sp-border)] p-2">
                  <For each={otherGroups()}>
                    {(group) => (
                      <ModuleSection
                        group={group}
                        compact
                        open={isGroupOpen(group.id, true)}
                        onOpenChange={(next) => setGroupOpen(group.id, next)}
                        onToggleModule={(mid) => app.toggleModule(mid)}
                        onToggleFeature={(fid, val) => app.setFeature(fid, val)}
                      />
                    )}
                  </For>
                </div>
              </CollapsiblePanel>
            </Collapsible>
          </Show>
        </div>
      </div>

      <footer class="shrink-0 border-t border-[var(--sp-border)] bg-[var(--sp-surface)] px-3.5 py-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-1.5">
            <Button
              id="pageOn"
              class="h-7 px-2.5 text-xs font-medium"
              onClick={() => app.setPageAll(app.activePage()?.id ?? null, true)}
            >
              <span>{app.activePage() ? app.t('ui.popup.pageAllOn') : app.t('ui.common.allOn')}</span>
            </Button>
            <Button
              id="pageOff"
              class="h-7 px-2.5 text-xs"
              onClick={() => app.setPageAll(app.activePage()?.id ?? null, false)}
            >
              <span>{app.activePage() ? app.t('ui.popup.pageAllOff') : app.t('ui.common.allOff')}</span>
            </Button>
          </div>
          <Button class="h-7 px-2 text-xs" onClick={() => app.toggleLang()}>
            <span>{app.lang() === 'en-US' ? '中文' : 'EN'}</span>
          </Button>
        </div>
        <p id="note" class="mt-1.5 mb-0 text-[10.5px] text-[var(--sp-text-dim)]">
          {app.t('ui.popup.refreshNote')}
        </p>
      </footer>
    </main>
  );
}

function PopupRoot() {
  const app = createExtensionApp({ needUrl: true });
  return (
    <ExtensionContext value={app}>
      <PopupInner />
    </ExtensionContext>
  );
}

render(() => <PopupRoot />, document.getElementById('root')!);
