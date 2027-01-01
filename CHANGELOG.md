# Changelog

## [3.2.1] - 2027-01-01

SteamPlus 3.2.1 prepares store-specific packages with localized, store-appropriate descriptions and the latest upstream scripts.

### Fixed

- Remove cross-browser mentions from package locale descriptions so Microsoft Edge validation no longer flags references to Chrome.
- Adapt zh_CN and en_US package descriptions separately for each target store in store packages.

## [3.2.0] - 2027-01-01

SteamPlus 3.2.0 launches the local manual-install package with automatic update checks and community social hub controls.

### Added

- Add automatic update checks, notifications and download prompts to the local manual-install package.
- Add feature toggles for social hub dashboard, waterfall feed, games & friends library, layout and bulk likes.
- Add official links to steamplus.cn and steamkit.cn on the About page.

### Changed

- Rename the Activity Feed module to Community Activity & Social Hub on the canonical steam-social-nexus script only.
- Decouple waterfall, layout and library FABs from activity.filter so each toggle controls its own entry.
- Mark bulk likes as account-write and keep it off by default, documented on the help page risk section.
- Redesign the SteamPlus extension icon, brand showcase assets and store graphics.
- Redesign popup, settings, help and about pages with light and dark themes, popup search and card view. (#2, #3, #4 by @oneo-me)
- Offer the packaged extension under GPL-3.0 so the family library module keeps its upstream license.
- Use only `Steam-Wishlist-Sidebar` and `steam-wishlist-helper` from `steam-scriptcat-scripts` for wishlist features.
- Add wishlist keyword/date filtering and batch removal (`wishlisthelper.filter`, account-write, off by default).

### Fixed

- Correct wishlist, cart and calendar author attribution to SmallRob and add their upstream source links.
- Improve About page contrast in light mode and show dynamic module and feature counts in the intro text.
- Attribute Social Hub features to SmallRob and filter, lightbox and hover to SmallFork per canonical source.
- Show all co-authors jointly in settings feature rows instead of only the first author, and merge module author lists.

### Removed

- Drop unused offscreen permission from manifest to minimize store review surface.
- Removed the non-canonical `wishlistpage` module and the legacy `steam-userscripts` build dependency.

## [3.1.0] - 2026-12-31

SteamPlus 3.1.0 adds Sonkwo support, three optional external scripts and a help page. Upgrading needs no action.

- Add Sonkwo price comparison, order export and spending analysis.
- Add optional PS Plus overlay, Steam Tidy and KeyScanDumper scripts.
- Add a help page covering switches, account risks and script sources.
- Fix recently added scripts not reading their switch state.
- Fix signed-in requests to Sonkwo, Givee and GamesForFarm.
- Protect saved script keys and tokens on newly supported sites.
