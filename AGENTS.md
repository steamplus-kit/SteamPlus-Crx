# SteamPlus

A Chrome and Edge extension that packages Steam userscripts behind individual feature switches. Read [ARCHITECTURE.md](ARCHITECTURE.md) before coding, then the relevant subjects.

## Principles

- Use Bun as the runtime, test runner and package manager. Do not add Node.js, npm, pnpm or Yarn commands or lockfiles.
- Never hand-edit generated files. Change their inputs and regenerate them.
- Fix userscript bugs upstream. Use build patches only for feature gates.
- Mark features that write to an account or the market as risky, and explain them on the help page.
- Preserve script authors and licenses.

## Working with the user

- Confirm before choosing an answer to an [open question](ARCHITECTURE.md#open-questions).
- Confirm before adding a dependency, extending browser permissions, renaming a feature ID or enabling an account-writing feature by default.
- Commit, push or merge only when asked. A request to publish a named version covers its release commit, tag and pushes; a request to prepare one does not.

## Verification

- Use the commands in [README](README.md#development). If the sibling directories are missing, run the standalone commands and say that packaging was not tested.
- Never use `bun --check` on build scripts, because it executes them.
- Run the browser test after changing injection, switching or in-page interface code.
- Keep the version equal in `package.json`, `packages/core/package.json`, `apps/extension/package.json`, `features.index.json`, `apps/extension/manifest.base.json`, `packages/core/src/version.ts` and `CHANGELOG.md`.

## Documentation

- Update a document only when a fact its reader needs changes, and repair documents you touch.
- Write only what code cannot show: purpose, boundaries and reasons. Let headings and tables explain themselves.
- Keep each fact in one document and link to it elsewhere.
- Stay within 16 KiB for READMEs and subjects, 12 KiB for `ARCHITECTURE.md` and 4 KiB for this file. Trim after editing when over.
- Keep `README.md` and `docs/readme/README.zh-CN.md` equivalent. Write other documents and new code comments in English.
- Record user-visible changes in [`changelog.d/`](changelog.d/README.md), never directly in `CHANGELOG.md`. A release rewrites `CHANGELOG.md` with that version only.
- Track plans and gaps in GitHub Issues, not roadmap files.
- Keep documentation on the code branch and reconcile it during merges.
