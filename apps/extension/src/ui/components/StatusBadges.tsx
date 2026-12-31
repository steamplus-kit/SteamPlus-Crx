import type { FeatureRisk, FeatureRuntimeState } from '@steamplus/core';
import { Show, useContext } from 'solid-js';
import { ExtensionContext } from '../store.ts';

export function FeatureStatusBadge(props: { state: FeatureRuntimeState; on: boolean }) {
  const app = useContext(ExtensionContext);
  const visible = () => props.on || props.state === 'pending';

  return (
    <Show when={visible()}>
      <span
        class={[
          'status inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap',
          {
            'loaded bg-emerald-500/12 text-emerald-600 [[data-theme=dark]_&]:text-emerald-400 border border-emerald-500/25': props.state === 'loaded',
            'pending bg-amber-500/14 text-amber-600 [[data-theme=dark]_&]:text-amber-400 border border-amber-500/30': props.state === 'pending',
            'armed bg-sky-500/12 text-sky-600 [[data-theme=dark]_&]:text-sky-400 border border-sky-500/25': props.state === 'armed',
            'error bg-rose-500/14 text-rose-600 [[data-theme=dark]_&]:text-rose-400 border border-rose-500/30': props.state === 'error' || props.state === 'timeout',
          },
        ]}
      >
        <span class="size-1.5 rounded-full bg-current" />
        {app.t(`ui.state.${props.state || 'off'}`)}
      </span>
    </Show>
  );
}

export function ReloadPolicyTag(props: { reload: boolean }) {
  const app = useContext(ExtensionContext);
  return (
    <Show when={props.reload}>
      <span
        class="eff-tag inline-flex shrink-0 items-center rounded-md border border-amber-500/28 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-medium leading-none text-amber-600 [[data-theme=dark]_&]:text-amber-400 whitespace-nowrap"
        title={app.t('ui.eff.reloadTip')}
      >
        {app.t('ui.eff.reloadShort')}
      </span>
    </Show>
  );
}

export function RiskTag(props: { risk: FeatureRisk }) {
  const app = useContext(ExtensionContext);
  const isRisky = () => props.risk === 'account-write' || props.risk === 'market-write';
  const label = () => (app.lang() === 'en-US' ? 'Account write' : '写账户');

  return (
    <Show when={isRisky()}>
      <span
        class="inline-flex shrink-0 items-center rounded-md border border-rose-500/28 bg-rose-500/10 px-1.5 py-0.5 text-[10px] font-medium leading-none text-rose-600 [[data-theme=dark]_&]:text-rose-400 whitespace-nowrap"
      >
        {label()}
      </span>
    </Show>
  );
}
