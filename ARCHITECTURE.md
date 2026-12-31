# SteamPlus architecture

SteamPlus packages existing userscripts as a Manifest V3 extension and puts a switch in front of each feature. A Bun build turns upstream scripts into injectable chains, the service worker registers the enabled chains, and a small in-page kernel reports their state.

## Code map

| Path | Responsibility |
| --- | --- |
| `features.index.json` | Source of truth for page rules, modules and features |
| `src/core/` | State, feature gating, page matching and i18n, without browser APIs |
| `src/platform/` | Adapters around `chrome.*` |
| `src/background/` | Chain registration, injection into open tabs and cross-origin requests |
| `src/content/` | In-page kernel, switch bridge, floating button dock and reload prompt |
| `src/ui/` | Popup, settings, about and help pages |
| `src/theme/` | Design tokens and one profile per page domain |
| `build/` | Generators, upstream packaging and repository checks |
| `upstream/` | Source manifest and locked third-party files |
| `scripts/` | End-to-end browser test |

## Boundaries

- `src/core/` never imports other layers and never touches `chrome.*`, `document` or `window`. This keeps it testable without a browser.
- `src/ui/` reaches browser APIs only through `src/platform/`.
- Build scripts use only Bun and its built-in modules, so a checkout needs no package installation.
- Feature IDs are permanent. Saved switches refer to them, and renaming one silently resets the user's choice.
- The `SK.*`, `sk.v2`, `--sk-*` and `__SK_*` names predate the SteamPlus brand. Keep them so existing installations retain their state.
- Upstream scripts are never edited in this repository. Gate them through [build patches](docs/architecture/upstream-build.md#patches).
- Every bundled module is MIT-licensed and names its authors, because `NOTICE` is generated from that data.
- The in-page status panel is read-only. Switches live only in the popup and settings, so there is one place to change state.

## Core flows

**Build.** The build resolves each userscript with its libraries, applies the feature patches and writes one chain per script. It also generates the chain list that the service worker and kernel share. See [Upstream build](docs/architecture/upstream-build.md).

**Injection.** The service worker registers only chains that have at least one enabled feature. A disabled chain therefore injects nothing after a reload. When a switch changes, the worker updates the registrations and injects missing chains into tabs that are already open.

**Switching.** The bridge runs before page scripts and gives both JavaScript worlds the current switches. Most features respond at once; those that restructure a page wait for a reload. See [Feature switching](docs/architecture/feature-switching.md).

**Cross-origin requests.** Userscripts send requests through the service worker. It attaches cookies only for an explicit list of hosts, so adding a script that needs a signed-in site means extending that list.

## Data and state

| Data | Location | Writer |
| --- | --- | --- |
| Switches and interface settings | `sk.v2` in `chrome.storage.local` | Popup, settings and first-run migration |
| Synchronous switch mirror | Page `localStorage` | Bridge and kernel |
| Tab counts | Service worker memory | Kernel reports |
| Script data | Storage chosen by each userscript | The userscript |

`chrome.storage.local` is authoritative. The mirror exists only because page scripts need an answer before asynchronous storage returns.

The first run migrates switches from the older extension's `sf_script_state`. It never writes back to the old key.

Generated files are committed for the registry, translations, chain list, source manifest and `NOTICE`. Edit their inputs and regenerate them.

## Open questions

- **Lazy loading.** Features declare a load strategy, but registration ignores it and injects each enabled chain at its script's own time. Decide whether to implement or remove the field.
- **Updates.** `src/background/update.js` contains an update check that nothing imports, and it points to the old SteamKit feed. Choose a release channel before connecting or deleting it.
- **Extension packs.** The kernel can register extra pages, data providers and themes, but no loader discovers packs. Decide on a loading model before documenting these as public APIs.

## Verification

Repository checks cover registry consistency, versions, generated files, permissions, layer boundaries and file sizes. Unit tests cover the kernel, migration, lists and interface components, and run the packaged content script in a sandbox.

The browser test loads the package against simulated Steam pages. It covers switching, reload prompts, button layout, external scripts and the help page. Real Steam pages, signed-in actions and account writes need manual review.

## Subjects

| Document | When to read |
| --- | --- |
| [Feature switching](docs/architecture/feature-switching.md) | Changing how features turn on or off, or adding a floating button |
| [Upstream build](docs/architecture/upstream-build.md) | Adding or updating a userscript, library or feature patch |
