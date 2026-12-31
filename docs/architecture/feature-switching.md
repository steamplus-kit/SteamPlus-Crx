# Feature switching

A browser cannot unload a script that has already run. SteamPlus therefore hides what it safely can at once and asks for a reload when only a fresh start gives a clean page.

## Live and reload features

| Kind | Use it when | Effect of a change |
| --- | --- | --- |
| Live | Hiding the feature's elements and guarding its entry points fully stops it | Immediate |
| Reload | The feature restructures the page or installs global handlers | Pending until the page reloads |

Features are live by default. The reload list in `packages/core/src/effect-policy.ts` is shared by the kernel, interface and build, so they cannot disagree about a feature.

Never present a pending change as active. The page prompt, status panel, settings and toolbar badge must all show the same pending state.

## Startup snapshot

The bridge records the switches when a page starts and keeps that snapshot until reload. A reload feature is pending when its current switch differs from the snapshot. Returning the switch to its original value clears the prompt.

Reload guards inside upstream scripts read the snapshot, while live guards read the current switch. Mixing them would leave a page half rebuilt after a change.

## Two JavaScript worlds

Chains run in either the extension's isolated world or the page's main world. Only the isolated world can read extension storage. The isolated bridge follows storage and passes changes to the main-world bridge, which uses the page's `localStorage` mirror until the first message arrives.

Each chain ends with a marker in a DOM attribute that both worlds can read. The kernel counts a feature as loaded only after seeing its marker. The service worker also uses markers to avoid injecting a chain twice.

## Floating buttons

Upstream scripts place their floating buttons at fixed positions without knowing about each other. The dock takes over the lower-right corner, hides buttons whose features are off and stacks the rest above the status pill.

Button visibility follows the current switch even for reload features. The button disappears at once, and the reload then removes the code behind it.

## Adding a reload feature

1. Add its ID to the reload list.
2. Guard the upstream entry point with the startup snapshot through a [build patch](upstream-build.md#patches).
3. Add a test that starts with the feature on, turns it off and expects a pending state.
4. Confirm in a browser that its elements are not created after the reload.

## Adding a floating button

Add an entry to `packages/core/src/fab-specs.ts` with a stable selector and the features that own the button. Leave drawers and edge handles out of the stack, because moving them breaks their own animation.
