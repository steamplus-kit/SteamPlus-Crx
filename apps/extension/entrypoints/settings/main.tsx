import { render } from '@solidjs/web';
import {
  aggregateAuthors,
  buildGroups,
  buildPageView,
  buildPagesOverview,
  filterSettingsGroups,
  groupLabel,
  moduleGroupBuckets,
} from '@steamplus/core';
import { Button } from '@ui-sdk/solid/button';
import { Input, InputClear, InputGroup } from '@ui-sdk/solid/input';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/solid/tabs';
import { For, Show, createMemo, createSignal, onSettled, useContext } from 'solid-js';
import { AboutView } from '../../src/ui/components/AboutView.tsx';
import { ModuleSection } from '../../src/ui/components/ModuleSection.tsx';
import { ReloadBanner } from '../../src/ui/components/ReloadBanner.tsx';
import { UpdateBanner, UpdateCard } from '../../src/ui/components/UpdateNotice.tsx';
import {
  ByPagePanelContent,
  SettingsHeader,
  SettingsOverviewGrid,
  ViewModeSwitch,
  type DomainFilter,
  type FeatViewMode,
  type SettingsTab,
} from '../../src/ui/components/SettingsParts.tsx';
import { ModuleIconBox, UiIcon } from '../../src/ui/icons.tsx';
import { ExtensionContext, createExtensionApp } from '../../src/ui/store.ts';
import '../../src/ui/styles.css';

const VALID_TABS: SettingsTab[] = ['modules', 'current', 'byPage', 'about'];
const LS_VIEW_KEY = 'sk.v2.settings.view';

function readSavedFeatView(): FeatViewMode {
  try {
    const parsed = JSON.parse(globalThis.localStorage?.getItem(LS_VIEW_KEY) || '{}');
    return parsed?.featView === 'cards' ? 'cards' : 'list';
  } catch (_) {
    return 'list';
  }
}

function readHashTab(): SettingsTab {
  const h = String(globalThis.location?.hash || '').slice(1) as SettingsTab;
  return VALID_TABS.includes(h) ? h : 'modules';
}

function SettingsInner() {
  const app = useContext(ExtensionContext);
  const allModIds = app.registry.modules.map((m) => m.id);

  const [tab, setTabState] = createSignal<SettingsTab>(readHashTab());
  const [featView, setFeatViewState] = createSignal<FeatViewMode>(readSavedFeatView());
  const [groupFilter, setGroupFilter] = createSignal('all');
  const [domainFilter, setDomainFilter] = createSignal<DomainFilter>('all');
  const [qMod, setQMod] = createSignal('');
  const [qCur, setQCur] = createSignal('');
  const [qPage, setQPage] = createSignal('');

  const [modClosed, setModClosed] = createSignal<Record<string, boolean>>(
    Object.fromEntries(allModIds.filter((id) => id !== 'libview').map((id) => [id, true])),
  );
  const [curClosed, setCurClosed] = createSignal<Record<string, boolean>>({});
  const [openPages, setOpenPages] = createSignal<Record<string, boolean>>({ 'store.app': true });

  function selectTab(next: SettingsTab) {
    setTabState(next);
    try { globalThis.history.replaceState(null, '', `#${next}`); } catch (_) {}
  }

  function changeFeatView(next: FeatViewMode) {
    setFeatViewState(next);
    try { globalThis.localStorage?.setItem(LS_VIEW_KEY, JSON.stringify({ featView: next })); } catch (_) {}
  }

  onSettled(() => {
    const onHash = () => setTabState(readHashTab());
    globalThis.addEventListener('hashchange', onHash);
    return () => globalThis.removeEventListener('hashchange', onHash);
  });

  const buckets = createMemo(() => moduleGroupBuckets(app.registry));
  const authors = createMemo(() => aggregateAuthors(app.registry));

  const totalFeatures = () => app.registry.features.length;
  const enabledFeatures = createMemo(() => {
    app.rev();
    return app.registry.features.filter((f) => app.isFeatureOn(f.id)).length;
  });
  const enabledRate = () => (totalFeatures() ? Math.round((enabledFeatures() / totalFeatures()) * 100) : 0);

  const currentView = createMemo(() => {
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

  const curPageLabel = () => (app.activePage() ? app.t(`page.${app.activePage()!.id}.name`) : app.t('ui.settings.noPage'));
  const scopeEnabled = () => app.scopeStats()?.enabled ?? currentView().enabled;
  const scopeLoaded = () => app.scopeStats()?.loaded ?? currentView().loaded;

  const allGroups = createMemo(() => {
    app.rev();
    app.lang();
    return buildGroups({
      registry: app.registry,
      flags: app.flags,
      gate: app.gate,
      t: (k, v) => app.t(k, v),
    });
  });

  const shownModules = createMemo(() => {
    const byBucket = groupFilter() === 'all'
      ? allGroups()
      : allGroups().filter((g) => g.group === groupFilter());
    return filterSettingsGroups(byBucket, qMod(), (k) => app.t(k));
  });

  const shownCurGroups = createMemo(() =>
    filterSettingsGroups(currentView().groups, qCur(), (k) => app.t(k)),
  );

  const allPagesOverview = createMemo(() => {
    app.rev();
    app.lang();
    return buildPagesOverview({
      registry: app.registry,
      flags: app.flags,
      t: (k, v) => app.t(k, v),
    });
  });

  const shownPages = createMemo(() => {
    let list = allPagesOverview();
    if (domainFilter() !== 'all') list = list.filter((p) => p.domain === domainFilter());
    const q = qPage().trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          `${p.name} ${p.id} ${p.modules.join(' ')}`.toLowerCase().includes(q) ||
          app.registry.features.some(
            (f) => f.pages.includes(p.id) && `${f.name} ${f.desc} ${(f.authors || []).join(' ')}`.toLowerCase().includes(q),
          ),
      );
    }
    return list;
  });

  function setAllModClosed(closed: boolean) {
    setModClosed(closed ? Object.fromEntries(allModIds.map((id) => [id, true])) : {});
  }

  function setAllCurClosed(closed: boolean) {
    setCurClosed(closed ? Object.fromEntries(allModIds.map((id) => [id, true])) : {});
  }

  return (
    <div class="min-h-screen bg-[var(--sp-bg)] text-[var(--sp-text)]">
      <div class="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
        <SettingsHeader curPageLabel={curPageLabel()} onSelectTab={selectTab} />

        <SettingsOverviewGrid
          bucketCount={buckets().length}
          enabledFeatures={enabledFeatures()}
          enabledRate={enabledRate()}
          scopeLoaded={scopeLoaded()}
          scopeEnabled={scopeEnabled()}
          curPageLabel={curPageLabel()}
          authors={authors()}
          onSelectTab={selectTab}
        />

        <ReloadBanner />

        <Tabs
          value={tab()}
          onValueChange={(next) => {
            if (next && VALID_TABS.includes(next as SettingsTab)) selectTab(next as SettingsTab);
          }}
          class="flex flex-col gap-4"
        >
          <TabsList
            id="tabs"
            aria-label={app.t('ui.settings.title')}
            class="flex flex-wrap gap-1 rounded-xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-1.5"
          >
            <TabsTab value="modules" class="tab gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold">
              <UiIcon name="modules" size={14} />
              <span>{app.t('ui.tab.modules')}</span>
              <span class="rounded-full bg-[var(--sp-subtle)] px-2 py-0.5 font-mono text-[11px]">
                {app.registry.modules.length}
              </span>
            </TabsTab>
            <TabsTab value="current" class="tab gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold">
              <UiIcon name="cursor" size={14} />
              <span>{app.t('ui.tab.current')}</span>
            </TabsTab>
            <TabsTab value="byPage" class="tab gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold">
              <UiIcon name="window" size={14} />
              <span>{app.t('ui.tab.byPage')}</span>
              <span class="rounded-full bg-[var(--sp-subtle)] px-2 py-0.5 font-mono text-[11px]">
                {app.registry.pages.length}
              </span>
            </TabsTab>
            <TabsTab value="about" class="tab gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold">
              <UiIcon name="info" size={14} />
              <span>{app.t('ui.tab.about')}</span>
            </TabsTab>
          </TabsList>

          <TabsPanel value="modules" keepMounted class="flex flex-col gap-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-3">
              <InputGroup class="min-w-60 flex-1">
                <UiIcon name="search" size={15} class="text-[var(--sp-text-dim)]" />
                <Input
                  id="searchMod"
                  type="search"
                  aria-label={app.t('ui.searchModules')}
                  placeholder={app.t('ui.searchModules')}
                  value={qMod()}
                  onValueChange={(v) => setQMod(v)}
                />
                <InputClear aria-label="Clear">
                  <UiIcon name="close" size={13} />
                </InputClear>
              </InputGroup>

              <div class="flex flex-wrap items-center gap-2">
                <ViewModeSwitch
                  value={featView()}
                  onChange={changeFeatView}
                  labelList={app.t('ui.feat.list')}
                  labelCards={app.t('ui.feat.cards')}
                />
                <Button class="h-8 px-2.5 text-xs" onClick={() => setAllModClosed(false)}>
                  <span>{app.t('ui.expandAll')}</span>
                </Button>
                <Button class="h-8 px-2.5 text-xs" onClick={() => setAllModClosed(true)}>
                  <span>{app.t('ui.collapseAll')}</span>
                </Button>
                <Button class="h-8 px-2.5 text-xs" onClick={() => app.setAll(true)}>
                  <span>{app.t('ui.common.allOn')}</span>
                </Button>
                <Button class="h-8 px-2.5 text-xs" onClick={() => app.setAll(false)}>
                  <span>{app.t('ui.common.allOff')}</span>
                </Button>
              </div>
            </div>

            <div class="flex flex-wrap gap-1.5">
              <button
                type="button"
                class={[
                  'inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                  {
                    'border-[var(--sp-border-strong)] bg-[var(--sp-accent-soft)] text-[var(--sp-accent)]': groupFilter() === 'all',
                    'border-[var(--sp-border)] bg-[var(--sp-card)] text-[var(--sp-text-muted)] hover:text-[var(--sp-text)]': groupFilter() !== 'all',
                  },
                ]}
                onClick={() => setGroupFilter('all')}
              >
                <span>{app.t('ui.filter.all')}</span>
                <span class="font-mono text-[11px] opacity-80">{allGroups().length}</span>
              </button>
              <For each={buckets()}>
                {(b) => {
                  const onCount = () => {
                    app.rev();
                    return b.modules.filter((m) => app.moduleState(m.id) !== 'off').length;
                  };
                  return (
                    <button
                      type="button"
                      class={[
                        'inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                        {
                          'border-[var(--sp-border-strong)] bg-[var(--sp-accent-soft)] text-[var(--sp-accent)]': groupFilter() === b.name,
                          'border-[var(--sp-border)] bg-[var(--sp-card)] text-[var(--sp-text-muted)] hover:text-[var(--sp-text)]': groupFilter() !== b.name,
                        },
                      ]}
                      onClick={() => setGroupFilter(b.name)}
                    >
                      <span>{groupLabel((k) => app.t(k), b.name)}</span>
                      <span class="font-mono text-[11px] opacity-80">
                        {onCount()}/{b.modules.length}
                      </span>
                    </button>
                  );
                }}
              </For>
            </div>

            <div id="modList" class="flex flex-col gap-3">
              <Show
                when={shownModules().length > 0}
                fallback={
                  <div class="rounded-2xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-10 text-center text-sm text-[var(--sp-text-muted)]">
                    {app.t('ui.empty.search')}
                  </div>
                }
              >
                <For each={shownModules()}>
                  {(group) => (
                    <ModuleSection
                      group={group}
                      featView={featView()}
                      open={Boolean(qMod().trim()) || !modClosed()[group.id]}
                      onOpenChange={(next) => setModClosed((prev) => ({ ...prev, [group.id]: !next }))}
                      onToggleModule={(mid, val) => app.setModule(mid, val)}
                      onToggleFeature={(fid, val) => app.setFeature(fid, val)}
                    />
                  )}
                </For>
              </Show>
            </div>
          </TabsPanel>

          <TabsPanel value="current" keepMounted class="flex flex-col gap-3.5">
            <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-4">
              <div class="flex items-center gap-3.5">
                <ModuleIconBox moduleId={currentView().groups[0]?.id || 'libview'} boxPx={42} iconPx={24} />
                <div>
                  <div class="text-sm font-bold text-[var(--sp-text)]">{currentView().pageName}</div>
                  <div class="text-xs text-[var(--sp-text-muted)]">
                    <Show
                      when={app.activePage()}
                      fallback={<span>{app.t('ui.popup.unmatched', { n: currentView().total })}</span>}
                    >
                      <span>{app.t('ui.popup.count', { n: scopeEnabled(), m: scopeLoaded() })}</span>
                    </Show>
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <Button class="h-8 px-3 text-xs font-medium" onClick={() => app.setPageAll(app.activePage()?.id ?? null, true)}>
                  <span>{app.t('ui.popup.pageAllOn')}</span>
                </Button>
                <Button class="h-8 px-3 text-xs" onClick={() => app.setPageAll(app.activePage()?.id ?? null, false)}>
                  <span>{app.t('ui.popup.pageAllOff')}</span>
                </Button>
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-3">
              <InputGroup class="min-w-60 flex-1">
                <UiIcon name="search" size={15} class="text-[var(--sp-text-dim)]" />
                <Input
                  id="searchCur"
                  type="search"
                  aria-label={app.t('ui.common.search')}
                  placeholder={app.t('ui.common.search')}
                  value={qCur()}
                  onValueChange={(v) => setQCur(v)}
                />
                <InputClear aria-label="Clear">
                  <UiIcon name="close" size={13} />
                </InputClear>
              </InputGroup>
              <div class="flex flex-wrap items-center gap-2">
                <ViewModeSwitch
                  value={featView()}
                  onChange={changeFeatView}
                  labelList={app.t('ui.feat.list')}
                  labelCards={app.t('ui.feat.cards')}
                />
                <Button class="h-8 px-2.5 text-xs" onClick={() => setAllCurClosed(false)}>
                  <span>{app.t('ui.expandAll')}</span>
                </Button>
                <Button class="h-8 px-2.5 text-xs" onClick={() => setAllCurClosed(true)}>
                  <span>{app.t('ui.collapseAll')}</span>
                </Button>
              </div>
            </div>

            <div id="curList" class="flex flex-col gap-3">
              <For each={shownCurGroups()}>
                {(group) => (
                  <ModuleSection
                    group={group}
                    featView={featView()}
                    open={Boolean(qCur().trim()) || (!currentView().unmatched && !curClosed()[group.id]) || curClosed()[group.id] === false}
                    onOpenChange={(next) => setCurClosed((prev) => ({ ...prev, [group.id]: !next }))}
                    onToggleModule={(_mid, val) => {
                      const ids = group.features.map((f) => f.id);
                      app.setMany(ids, val);
                    }}
                    onToggleFeature={(fid, val) => app.setFeature(fid, val)}
                  />
                )}
              </For>
            </div>
          </TabsPanel>

          <TabsPanel value="byPage" keepMounted class="flex flex-col gap-3.5">
            <ByPagePanelContent
              allPages={allPagesOverview()}
              shownPages={shownPages()}
              domainFilter={domainFilter()}
              onDomainChange={setDomainFilter}
              query={qPage()}
              onQueryChange={setQPage}
              featView={featView()}
              onFeatViewChange={changeFeatView}
              openPages={openPages()}
              onOpenPagesChange={setOpenPages}
            />
          </TabsPanel>

          <TabsPanel value="about">
            <div class="mb-3"><UpdateBanner /></div>
            <UpdateCard />
            <AboutView />
            <p class="mt-4 text-center text-xs text-[var(--sp-text-dim)]">{app.t('ui.copyrightNote')}</p>
          </TabsPanel>
        </Tabs>
      </div>
    </div>
  );
}

function SettingsRoot() {
  const app = createExtensionApp({ needUrl: true });
  return (
    <ExtensionContext value={app}>
      <SettingsInner />
    </ExtensionContext>
  );
}

render(() => <SettingsRoot />, document.getElementById('root')!);
