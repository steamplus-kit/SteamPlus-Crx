# Changelog fragments

Each change that users can notice adds one kebab-case Markdown file here, such as `fix-badge-prices.md`. Do not edit `CHANGELOG.md` until release.

```markdown
### Fixed

- Fix missing prices on badge cards. (#12 by @alice)
```

- Use only `### Added`, `### Changed`, `### Deprecated`, `### Removed`, `### Fixed` or `### Security`.
- Write one sentence per bullet, at most 120 characters, describing the result for users.
- Credit related pull requests and their authors. Omit the reference when there is none.
- Start breaking changes with `Breaking:`.
- Leave out refactors, tests, tooling and documentation.

A release rewrites `CHANGELOG.md` from these files and deletes them. Keep this README.
