import {
  buildGroups,
  filterSettingsGroups,
  type AuthorSummary,
  type PageOverviewItem,
} from '@steamplus/core';
import { Button } from '@ui-sdk/solid/button';
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/solid/collapsible';
import { Input, InputClear, InputGroup } from '@ui-sdk/solid/input';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/solid/segmented-control';
import { Switch, SwitchThumb } from '@ui-sdk/solid/switch';
import { For, Show, createMemo, createSignal, useContext } from 'solid-js';
import { PageIconBox, UiIcon, type UiIconName } from '../icons.tsx';
import { ExtensionContext } from '../store.ts';
import { ModuleSection } from './ModuleSection.tsx';

export type FeatViewMode = 'list' | 'cards';
export type SettingsTab = 'modules' | 'current' | 'byPage' | 'about';
export type DomainFilter = 'all' | 'store' | 'community' | 'tools';

export function SettingsHeader(props: {
  curPageLabel: string;
  onSelectTab: (tab: SettingsTab) => void;
}) {
  const app = useContext(ExtensionContext);
  return (
    <header class="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--sp-border)] bg-[var(--sp-card)] px-5 py-4 shadow-xs">
      <div class="flex items-center gap-4">
        <div class="relative flex size-13 shrink-0 items-center justify-center rounded-2xl border border-sky-400/25 bg-sky-500/10 p-1.5 shadow-inner">
          <img src="/icons/brand-mark-v5.png" alt="SteamPlus" class="size-10 object-contain" />
        </div>
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h1 id="title" class="m-0 text-lg font-bold tracking-tight text-[var(--sp-text)]">
              {app.t('ui.settings.title')}
            </h1>
            <span id="extVer" class="rounded-md border border-[var(--sp-border)] bg-[var(--sp-subtle)] px-2 py-0.5 font-mono text-xs text-[var(--sp-text-muted)]">
              v{app.VERSION}
            </span>
            <span class="rounded-md border border-emerald-500/30 bg-emerald-500/12 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 [[data-theme=dark]_&]:text-emerald-400">
              MIT
            </span>
          </div>
          <p class="mt-0.5 mb-0 text-xs text-[var(--sp-text-muted)]">{app.t('ui.settings.heroSub', { m: app.registry.modules.length, f: app.registry.features.length })}</p>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <Button
          id="curChip"
          class="h-8 gap-1.5 rounded-full px-3 text-xs"
          onClick={() => props.onSelectTab('current')}
        >
          <UiIcon name="cursor" size={14} class="text-[var(--sp-accent)]" />
          <span>{app.t('ui.settings.currentTab')}: {props.curPageLabel}</span>
        </Button>
        <Button
          class="h-8 px-2.5 text-xs"
          onClick={() => app.toggleTheme()}
          title={app.theme() === 'light' ? 'Dark' : 'Light'}
        >
          <UiIcon name={app.theme() === 'light' ? 'moon' : 'sun'} size={15} />
        </Button>
        <Button id="helpBtn" class="h-8 px-3 text-xs" onClick={() => app.openHelp()}>
          <span>{app.t('ui.help.open')}</span>
        </Button>
        <Button id="langBtn" class="h-8 px-3 text-xs font-medium" onClick={() => app.toggleLang()}>
          <span>{app.lang() === 'en-US' ? '中文' : 'English'}</span>
        </Button>
      </div>
    </header>
  );
}

export function SettingsOverviewGrid(props: {
  bucketCount: number;
  enabledFeatures: number;
  enabledRate: number;
  scopeLoaded: number;
  scopeEnabled: number;
  curPageLabel: string;
  authors: AuthorSummary[];
  onSelectTab: (tab: SettingsTab) => void;
}) {
  const app = useContext(ExtensionContext);
  return (
    <section class="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4" aria-label="Overview">
      <StatCard
        icon="layers"
        rgb="56,189,248"
        label={app.t('ui.ov.modules')}
        value={String(app.registry.modules.length)}
        sub={`${props.bucketCount} ${app.t('ui.ov.groupsUnit')}`}
        onClick={() => props.onSelectTab('modules')}
      />
      <StatCard
        icon="bolt"
        rgb="52,211,153"
        label={app.t('ui.ov.enabled')}
        value={String(props.enabledFeatures)}
        sub={app.t('ui.ov.rate', { n: props.enabledRate })}
        rate={props.enabledRate}
      />
      <StatCard
        icon="pulse"
        rgb="96,165,250"
        label={app.t('ui.ov.loaded')}
        value={`${props.scopeLoaded} / ${props.scopeEnabled}`}
        sub={props.curPageLabel}
        onClick={() => props.onSelectTab('current')}
      />
      <StatCard
        icon="users"
        rgb="192,132,252"
        label={app.t('ui.ov.authors')}
        value={String(props.authors.length)}
        sub={app.t('ui.ov.mit')}
        onClick={() => props.onSelectTab('about')}
      />
    </section>
  );
}

export function ByPagePanelContent(props: {
  allPages: PageOverviewItem[];
  shownPages: PageOverviewItem[];
  domainFilter: DomainFilter;
  onDomainChange: (next: DomainFilter) => void;
  query: string;
  onQueryChange: (next: string) => void;
  featView: FeatViewMode;
  onFeatViewChange: (next: FeatViewMode) => void;
  openPages: Record<string, boolean>;
  onOpenPagesChange: (next: Record<string, boolean>) => void;
}) {
  const app = useContext(ExtensionContext);
  return (
    <>
      <div class="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-3">
        <InputGroup class="min-w-60 flex-1">
          <UiIcon name="search" size={15} class="text-[var(--sp-text-dim)]" />
          <Input
            id="search2"
            type="search"
            aria-label={app.t('ui.common.search')}
            placeholder={app.t('ui.common.search')}
            value={props.query}
            onValueChange={(v) => props.onQueryChange(v)}
          />
          <InputClear aria-label="Clear">
            <UiIcon name="close" size={13} />
          </InputClear>
        </InputGroup>
        <div class="flex flex-wrap items-center gap-2">
          <ViewModeSwitch
            value={props.featView}
            onChange={props.onFeatViewChange}
            labelList={app.t('ui.feat.list')}
            labelCards={app.t('ui.feat.cards')}
          />
          <Button
            class="h-8 px-2.5 text-xs"
            onClick={() =>
              props.onOpenPagesChange(Object.fromEntries(props.shownPages.map((p) => [p.id, true])))
            }
          >
            <span>{app.t('ui.expandAll')}</span>
          </Button>
          <Button class="h-8 px-2.5 text-xs" onClick={() => props.onOpenPagesChange({})}>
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
        <For
          each={[
            ['all', app.t('ui.filter.all')],
            ['store', app.t('ui.domain.store')],
            ['community', app.t('ui.domain.community')],
            ['tools', app.t('ui.domain.tools')],
          ] as const}
        >
          {([val, label]) => {
            const cnt = () =>
              val === 'all'
                ? props.allPages.length
                : props.allPages.filter((p) => p.domain === val).length;
            return (
              <button
                type="button"
                class={[
                  'inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                  {
                    'border-[var(--sp-border-strong)] bg-[var(--sp-accent-soft)] text-[var(--sp-accent)]': props.domainFilter === val,
                    'border-[var(--sp-border)] bg-[var(--sp-card)] text-[var(--sp-text-muted)] hover:text-[var(--sp-text)]': props.domainFilter !== val,
                  },
                ]}
                onClick={() => props.onDomainChange(val)}
              >
                <span>{label}</span>
                <span class="font-mono text-[11px] opacity-80">{cnt()}</span>
              </button>
            );
          }}
        </For>
      </div>

      <div id="pages" class="flex flex-col gap-3">
        <For each={props.shownPages}>
          {(p) => (
            <PageRuleCard
              page={p}
              open={Boolean(props.query.trim()) || Boolean(props.openPages[p.id])}
              onOpenChange={(next) => props.onOpenPagesChange({ ...props.openPages, [p.id]: next })}
              query={props.query}
              featView={props.featView}
            />
          )}
        </For>
      </div>
    </>
  );
}

export function StatCard(props: {
  icon: UiIconName;
  rgb: string;
  label: string;
  value: string;
  sub: string;
  rate?: number;
  onClick?: () => void;
}) {
  return (
    <div
      class={[
        'flex items-center gap-3.5 rounded-2xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-4 transition-colors',
        { 'cursor-pointer hover:border-[var(--sp-border-strong)]': Boolean(props.onClick) },
      ]}
      onClick={() => props.onClick?.()}
    >
      <span
        class="inline-flex size-11 shrink-0 items-center justify-center rounded-xl"
        style={{
          background: `linear-gradient(135deg, rgba(${props.rgb}, 0.22), rgba(${props.rgb}, 0.06))`,
          border: `1px solid rgba(${props.rgb}, 0.3)`,
        }}
      >
        <UiIcon name={props.icon} size={21} color={`rgb(${props.rgb})`} />
      </span>
      <div class="min-w-0 flex-1">
        <div class="truncate text-xs text-[var(--sp-text-muted)]">{props.label}</div>
        <div class="mt-0.5 text-xl font-bold tracking-tight text-[var(--sp-text)]">{props.value}</div>
        <div class="mt-1 flex items-center gap-2 text-[11px] text-[var(--sp-text-dim)]">
          <span class="truncate">{props.sub}</span>
          <Show when={props.rate !== undefined}>
            <span class="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--sp-subtle)]">
              <span
                class="block h-full rounded-full bg-emerald-400 transition-all"
                style={{ width: `${props.rate ?? 0}%` }}
              />
            </span>
          </Show>
        </div>
      </div>
    </div>
  );
}

export function ViewModeSwitch(props: {
  value: FeatViewMode;
  onChange: (next: FeatViewMode) => void;
  labelList: string;
  labelCards: string;
}) {
  return (
    <SegmentedControl
      aria-label="Feature view"
      value={props.value}
      onValueChange={(next) => {
        if (next === 'list' || next === 'cards') props.onChange(next);
      }}
      class="shrink-0"
    >
      <SegmentedControlIndicator />
      <SegmentedControlItem value="list" class="px-2.5 text-xs">
        <span class="inline-flex items-center gap-1.5">
          <UiIcon name="rows" size={13} />
          <span>{props.labelList}</span>
        </span>
      </SegmentedControlItem>
      <SegmentedControlItem value="cards" class="px-2.5 text-xs">
        <span class="inline-flex items-center gap-1.5">
          <UiIcon name="modules" size={13} />
          <span>{props.labelCards}</span>
        </span>
      </SegmentedControlItem>
    </SegmentedControl>
  );
}

export function PageRuleCard(props: {
  page: PageOverviewItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  query: string;
  featView: FeatViewMode;
}) {
  const app = useContext(ExtensionContext);
  const [subClosed, setSubClosed] = createSignal<Record<string, boolean>>({});

  const pageGroups = createMemo(() => {
    app.rev();
    app.lang();
    const fs = app.registry.features.filter((f) => f.pages.includes(props.page.id));
    const groups = buildGroups({
      registry: app.registry,
      flags: app.flags,
      gate: app.gate,
      features: fs,
      t: (k, v) => app.t(k, v),
    });
    return filterSettingsGroups(groups, props.query, (k) => app.t(k));
  });

  const isPartial = () => props.page.enabled > 0 && props.page.enabled < props.page.total;

  return (
    <Collapsible
      data-page={props.page.id}
      open={props.open}
      onOpenChange={(next) => props.onOpenChange(next)}
      class="overflow-hidden rounded-2xl border border-[var(--sp-border)] bg-[var(--sp-card)] transition-colors hover:border-[var(--sp-border-strong)]"
    >
      <div class="flex items-center gap-3 px-4 py-3">
        <CollapsibleTrigger class="sp-collapsible-trigger flex min-w-0 flex-1 items-center gap-3 p-0">
          <PageIconBox pageId={props.page.id} domain={props.page.domain} boxPx={36} iconPx={20} />
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-2">
              <span class="truncate text-sm font-semibold text-[var(--sp-text)]">{props.page.name}</span>
              <span
                class={[
                  'rounded-full px-2 py-0.5 text-[10.5px] font-medium',
                  {
                    'bg-sky-500/14 text-sky-600 [[data-theme=dark]_&]:text-sky-400': props.page.domain === 'store',
                    'bg-emerald-500/14 text-emerald-600 [[data-theme=dark]_&]:text-emerald-400': props.page.domain === 'community',
                    'bg-violet-500/14 text-violet-600 [[data-theme=dark]_&]:text-violet-400': props.page.domain === 'tools',
                  },
                ]}
              >
                {app.t(`ui.domain.${props.page.domain}`)}
              </span>
              <span class="font-mono text-xs text-[var(--sp-text-muted)]">
                <strong class="text-[var(--sp-text)]">{props.page.enabled}</strong> / {props.page.total}
              </span>
            </div>
          </div>
          <span class={['text-[var(--sp-text-muted)] transition-transform duration-150', { 'rotate-90': props.open }]}>
            <UiIcon name="chevron" size={14} />
          </span>
        </CollapsibleTrigger>

        <div onClick={(e) => e.stopPropagation()}>
          <Switch
            aria-label={props.page.name}
            class={[{ 'sp-switch-partial': isPartial() }]}
            checked={props.page.enabled > 0}
            onCheckedChange={() => {
              app.setPageAll(props.page.id, props.page.enabled < props.page.total);
            }}
          >
            <SwitchThumb />
          </Switch>
        </div>
      </div>

      <CollapsiblePanel>
        <div class="flex flex-col gap-2.5 border-t border-[var(--sp-border)] bg-[var(--sp-bg)]/40 p-3.5">
          <For each={pageGroups()}>
            {(group) => (
              <ModuleSection
                group={group}
                featView={props.featView}
                open={Boolean(props.query.trim()) || !subClosed()[group.id]}
                onOpenChange={(next) => setSubClosed((prev) => ({ ...prev, [group.id]: !next }))}
                onToggleModule={(mid, val) => {
                  const ids = app.registry.features
                    .filter((f) => f.module === mid && f.pages.includes(props.page.id))
                    .map((f) => f.id);
                  app.setMany(ids, val);
                }}
                onToggleFeature={(fid, val) => app.setFeature(fid, val)}
              />
            )}
          </For>
        </div>
      </CollapsiblePanel>
    </Collapsible>
  );
}
