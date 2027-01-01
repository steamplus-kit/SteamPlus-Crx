import { MODULE_THEME, formatAuthors, hexToRgb, moduleEnText, moduleStateKey, type FeatureRowView, type ModuleGroupView } from '@steamplus/core';
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/solid/collapsible';
import { Switch, SwitchThumb } from '@ui-sdk/solid/switch';
import { For, Show, useContext } from 'solid-js';
import { ModuleIconBox, UiIcon } from '../icons.tsx';
import { ExtensionContext } from '../store.ts';
import { FeatureStatusBadge, ReloadPolicyTag, RiskTag } from './StatusBadges.tsx';

export function FeatureRow(props: {
  feature: FeatureRowView;
  mode: 'list' | 'cards' | 'compact';
  onToggle: (id: string, next: boolean) => void;
}) {
  const app = useContext(ExtensionContext);
  const isCard = () => props.mode === 'cards';
  const isCompact = () => props.mode === 'compact';

  return (
    <div
      data-id={props.feature.id}
      data-state={props.feature.state}
      class={[
        'row group relative transition-colors',
        {
          'line flex items-center justify-between gap-3 rounded-lg px-2.5 py-2 hover:bg-[var(--sp-subtle)]': !isCard(),
          'flex flex-col justify-between gap-2.5 rounded-xl border border-[var(--sp-border)] bg-[var(--sp-subtle)] p-3 hover:border-[var(--sp-border-strong)]': isCard(),
          'opacity-70': !props.feature.on && props.feature.state !== 'pending',
          'is-off': !props.feature.on,
        },
      ]}
      onClick={(e) => {
        const target = e.target as HTMLElement | null;
        if (target && target.closest('[data-slot="switch"], a, button, input, label')) return;
        props.onToggle(props.feature.id, !props.feature.on);
      }}
    >
      <Show
        when={isCard()}
        fallback={
          <>
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="name truncate text-[13px] font-medium whitespace-nowrap text-[var(--sp-text)]">
                  {props.feature.name}
                </span>
                <ReloadPolicyTag reload={props.feature.reload} />
                <RiskTag risk={props.feature.risk} />
                <Show when={!isCompact() && props.feature.authors.length > 0}>
                  <span
                    class="by inline-block whitespace-nowrap rounded bg-[var(--sp-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--sp-text-muted)]"
                    title={props.feature.authors.join(' · ')}
                  >
                    {formatAuthors(props.feature.authors)}
                  </span>
                </Show>
              </div>
              <Show when={props.feature.desc}>
                <p class="mt-0.5 truncate text-[11.5px] text-[var(--sp-text-muted)]" title={props.feature.desc}>
                  {props.feature.desc}
                </p>
              </Show>
            </div>
            <div class="flex shrink-0 items-center gap-2.5">
              <FeatureStatusBadge state={props.feature.state} on={props.feature.on} />
              <Switch
                aria-label={props.feature.name}
                checked={props.feature.on}
                onCheckedChange={(next) => props.onToggle(props.feature.id, next)}
              >
                <SwitchThumb />
              </Switch>
            </div>
          </>
        }
      >
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="name truncate text-[13px] font-semibold whitespace-nowrap text-[var(--sp-text)]">
                {props.feature.name}
              </span>
              <ReloadPolicyTag reload={props.feature.reload} />
              <RiskTag risk={props.feature.risk} />
            </div>
          </div>
          <Switch
            aria-label={props.feature.name}
            checked={props.feature.on}
            onCheckedChange={(next) => props.onToggle(props.feature.id, next)}
          >
            <SwitchThumb />
          </Switch>
        </div>
        <p class="line-clamp-2 text-[11.5px] leading-relaxed text-[var(--sp-text-muted)]" title={props.feature.desc}>
          {props.feature.desc}
        </p>
        <div class="flex items-center justify-between gap-2 pt-0.5 text-[10.5px] text-[var(--sp-text-dim)]">
          <span class="truncate">
            {props.feature.authors.join(' · ')} · {app.t('ui.ov.mit').includes('MIT') ? 'MIT' : props.feature.license}
          </span>
          <FeatureStatusBadge state={props.feature.state} on={props.feature.on} />
        </div>
      </Show>
    </div>
  );
}

export function ModuleSection(props: {
  group: ModuleGroupView;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onToggleModule: (moduleId: string, next: boolean) => void;
  onToggleFeature: (featureId: string, next: boolean) => void;
  featView?: 'list' | 'cards';
  compact?: boolean;
}) {
  const app = useContext(ExtensionContext);
  const enTitle = () => moduleEnText(props.group.id, props.group.name);
  const theme = () => MODULE_THEME[props.group.id] ?? { c1: '#38bdf8', c2: '#0ea5e9', en: '' };
  const accentRgb = () => hexToRgb(theme().c1);
  const isPartial = () => props.group.state === 'partial';
  const isChecked = () => props.group.state !== 'off';
  const viewMode = () => (props.compact ? 'compact' : (props.featView ?? 'list'));

  return (
    <Collapsible
      data-module={props.group.id}
      open={props.open}
      onOpenChange={(next) => props.onOpenChange(next)}
      class="overflow-hidden rounded-xl border border-[var(--sp-border)] bg-[var(--sp-card)] transition-colors hover:border-[var(--sp-border-strong)]"
      style={
        props.compact
          ? undefined
          : {
              'background-image': `radial-gradient(420px 150px at 96% -20%, rgba(${accentRgb()}, 0.11) 0%, transparent 72%)`,
            }
      }
    >
      <div class="mod-head flex items-center gap-2.5 px-3.5 py-2.5">
        <CollapsibleTrigger class="sp-collapsible-trigger flex min-w-0 flex-1 items-center gap-3 p-0">
          <ModuleIconBox
            moduleId={props.group.id}
            boxPx={props.compact ? 32 : 38}
            iconPx={props.compact ? 18 : 21}
          />
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-2">
              <span class="truncate text-[13.5px] font-semibold text-[var(--sp-text)]">
                {props.group.name}
              </span>
              <Show when={!props.compact && enTitle()}>
                <span class="hidden truncate text-xs text-[var(--sp-text-dim)] md:inline">
                  {enTitle()}
                </span>
              </Show>
              <span
                class={[
                  'inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium',
                  {
                    'bg-sky-500/14 text-sky-600 [[data-theme=dark]_&]:text-sky-400': props.group.state === 'on',
                    'bg-amber-500/15 text-amber-600 [[data-theme=dark]_&]:text-amber-400': props.group.state === 'partial',
                    'bg-[var(--sp-subtle)] text-[var(--sp-text-muted)]': props.group.state === 'off',
                  },
                ]}
              >
                {props.group.onCount}/{props.group.total}
                <Show when={props.group.state === 'partial'}>
                  <span class="ml-1 text-[10px]">· {app.t(moduleStateKey('partial'))}</span>
                </Show>
              </span>
            </div>
            <Show when={!props.compact}>
              <p class="mt-0.5 line-clamp-1 text-xs text-[var(--sp-text-muted)]">
                {app.t(`ui.mdesc.${props.group.id}`)}
              </p>
            </Show>
          </div>
          <span
            class={[
              'inline-flex size-6 shrink-0 items-center justify-center rounded-md text-[var(--sp-text-muted)] transition-transform duration-150',
              { 'rotate-90': props.open },
            ]}
          >
            <UiIcon name="chevron" size={14} />
          </span>
        </CollapsibleTrigger>

        <div
          class="flex shrink-0 items-center pl-1"
          onClick={(e) => e.stopPropagation()}
        >
          <Switch
            aria-label={props.group.name}
            class={[{ 'sp-switch-partial': isPartial() }]}
            checked={isChecked()}
            onCheckedChange={() => {
              const next = props.group.state !== 'on';
              props.onToggleModule(props.group.id, next);
            }}
          >
            <SwitchThumb />
          </Switch>
        </div>
      </div>

      <CollapsiblePanel keepMounted>
        <div class="mod-body border-t border-[var(--sp-border)] px-3 py-2.5">
          <Show when={!props.compact && props.group.authors.length > 0}>
            <div class="mb-2 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-[var(--sp-text-dim)]">
              <span>
                {app.t('ui.modAuthors')}: <strong class="font-medium text-[var(--sp-text-muted)]">{props.group.authors.join(' · ')}</strong>
              </span>
              <Show when={props.group.sourceUrl}>
                <a
                  href={props.group.sourceUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  class="inline-flex items-center gap-1 text-[var(--sp-accent)] hover:underline"
                >
                  <span>{props.group.source}</span>
                  <UiIcon name="external" size={11} />
                </a>
              </Show>
            </div>
          </Show>

          <div
            class={[
              {
                'flex flex-col divide-y divide-[var(--sp-border)]/50': viewMode() !== 'cards',
                'grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3': viewMode() === 'cards',
              },
            ]}
          >
            <For each={props.group.features}>
              {(feature) => (
                <FeatureRow
                  feature={feature}
                  mode={viewMode()}
                  onToggle={props.onToggleFeature}
                />
              )}
            </For>
          </div>
        </div>
      </CollapsiblePanel>
    </Collapsible>
  );
}
