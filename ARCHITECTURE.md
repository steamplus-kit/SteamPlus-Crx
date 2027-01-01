# SteamPlus architecture

SteamPlus packages existing userscripts as a Manifest V3 extension and puts a switch in front of each feature. WXT builds the extension shell in a Bun monorepo, a packaging step turns upstream scripts into injectable chains, the service worker registers enabled chains, and a small in-page kernel reports their state.

## Code map

| Path | Responsibility |
| --- | --- |
| `features.index.json` | Source of truth for page rules, modules and features |
| `packages/core/` | State, feature gating, page matching, chain metadata and i18n, without browser APIs |
| `apps/extension/entrypoints/` | WXT entrypoints for the service worker, content scripts and extension pages |
| `apps/extension/src/platform/` | Adapters around `chrome.*` |
| `apps/extension/src/background/` | Chain registration, injection into open tabs and cross-origin requests |
| `apps/extension/src/content/` | In-page kernel runner, switch bridge, floating button dock and reload prompt |
| `apps/extension/src/ui/` | Reactive store and SolidJS 2 + UI SDK + Tailwind CSS interface components |
| `apps/extension/public/` | Icons, locale catalogs, domain theme profiles and legacy page redirects |
| `build/` | Generators, upstream packaging and repository checks |
| `upstream/` | Source manifest and locked third-party files |
| `scripts/` | End-to-end browser test |

## Boundaries

- `packages/core/` never imports other layers and never touches `chrome.*`, `document` or `window`. This keeps it testable without a browser.
- `apps/extension/src/ui/` and HTML entrypoints reach browser APIs only through `apps/extension/src/platform/`.
- Build scripts under `build/` use only Bun and its built-in modules, while WXT and Vite bundle `apps/extension/`.
- Feature IDs are permanent. Saved switches refer to them, and renaming one silently resets the user's choice.
- The `SK.*`, `sk.v2`, `--sk-*` and `__SK_*` names predate the SteamPlus brand. Keep them so existing installations retain their state.
- Upstream scripts are never edited in this repository. Gate them through [build patches](docs/architecture/upstream-build.md#patches).
- Every bundled module keeps the license of its upstream script and names its authors, because `NOTICE` is generated from that data. The family module is GPL-3.0 upstream, so the packaged extension is offered under GPL-3.0 as a whole.
- The in-page status panel is read-only. Switches live only in the popup and settings, so there is one place to change state.

## Core flows

**Build.** The build resolves each userscript with its libraries, applies the feature patches and writes one chain per script. It also generates the chain list that the service worker and kernel share. See [Upstream build](docs/architecture/upstream-build.md).

**Injection.** The service worker registers only chains that have at least one enabled feature. A disabled chain therefore injects nothing after a reload. When a switch changes, the worker updates the registrations and injects missing chains into tabs that are already open.

**Switching.** The bridge runs before page scripts and gives both JavaScript worlds the current switches. Most features respond at once; those that restructure a page wait for a reload. See [Feature switching](docs/architecture/feature-switching.md).

**Cross-origin requests.** Userscripts send requests through the service worker. It attaches cookies only for an explicit list of hosts, so adding a script that needs a signed-in site means extending that list.

**Local updates.** `pack:local` embeds `local-update.json` (`steamplus-local` channel) into `SteamPlus-local.zip`; store packages omit the file and never run update checks. Local builds check on service worker start and popup/settings open, throttled to 6 hours, send a notification once per new version and offer the zip download in the UI. MV3 forbids replacing an unpacked extension's files, so applying an update means extracting over the same folder and reloading on the browser's extensions page. No feed address is hardcoded in source: `pack:local` requires `SP_UPDATE_FEED_URL` (https) from environment variables (or an untracked `.env.local` loaded by Bun) and optionally reads `SP_UPDATE_DOWNLOAD_URL`, `SP_UPDATE_HELP_URL` and `SP_UPDATE_SITE_URL`.

## Data and state

| Data | Location | Writer |
| --- | --- | --- |
| Switches and interface settings | `sk.v2` in `chrome.storage.local` | Popup, settings and first-run migration |
| Local update state | `sp.local.update` in `chrome.storage.local` | Service worker (local packages only) |
| Synchronous switch mirror | Page `localStorage` | Bridge and kernel |
| Tab counts | Service worker memory | Kernel reports |
| Script data | Storage chosen by each userscript | The userscript |

`chrome.storage.local` is authoritative. The mirror exists only because page scripts need an answer before asynchronous storage returns.

The first run migrates switches from the older extension's `sf_script_state`. It never writes back to the old key.

Generated files are committed for the registry, translations, chain list, source manifest and `NOTICE`. Edit their inputs and regenerate them.

## Open questions

- **Lazy loading.** Features declare a load strategy, but registration ignores it and injects each enabled chain at its script's own time. Decide whether to implement or remove the field.
- **Extension packs.** The kernel can register extra pages, data providers and themes, but no loader discovers packs. Decide on a loading model before documenting these as public APIs.

## Verification

Repository checks cover registry consistency, versions, generated files, permissions, layer boundaries and file sizes. Unit tests cover the kernel, migration, lists and interface components, and run the packaged content script in a sandbox.

The browser test loads the package against simulated Steam pages. It covers switching, reload prompts, button layout, external scripts and the help page. Real Steam pages, signed-in actions and account writes need manual review.

## Subjects

| Document | When to read |
| --- | --- |
| [Feature switching](docs/architecture/feature-switching.md) | Changing how features turn on or off, or adding a floating button |
| [Upstream build](docs/architecture/upstream-build.md) | Adding or updating a userscript, library or feature patch |
