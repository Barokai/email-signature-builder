# AGENTS.md — email-signature-builder

Static single-page tool, no build step, no package manager. Hand-written HTML/CSS/JS.

## Layout

- `index.html`, `styles.css`, `script.js` (state, i18n, layouts, URL parameters), `template-manager.js`, `templates/`
  (built-in JSON templates), `version.js`.
- Docs: `README.md`, `URL-PARAMETERS.md`, `CHANGELOG.md`.
- All asset paths are relative, because the site is served from the `/email-signature-builder/` subpath.

## Deploy on push

`.github/workflows/pages.yml` publishes the repo to <https://barokai.github.io/email-signature-builder/> on every push
to `main`. Merging to `main` is publishing.

## Preview and test

No build. CI checks the JavaScript syntax, the version (`bash .github/scripts/check_version.sh`) and the PR title.
Preview with a static server (e.g. `npx http-server`), then check: light and dark theme, mobile width, German and
English, every layout (classic, modern, minimal, card, custom) and the URL parameters.

## Conventions

- `SignatureConfig` class holds the state; i18n through the `translations` object (DE/EN).
- Dark mode is styled via `body:not(.light-theme)`, not `body.dark-theme`.
- Adding an input: declare/initialize it in `initializeElements()`, bind listeners in `bindEvents()`, handle it in
  `collectSettings()` and `loadSettings()`, update `SignatureConfig` and `updateFromInputs()`, add DE and EN translations,
  confirm the live preview updates.
- The URL parameters are public: shared links use them, so don't rename or remove them.
- Only generic sample data (e.g. "Max Mustermann"), never real personal data.
- Accessibility: ARIA labels, semantic HTML, responsive breakpoints.
- Follow `.editorconfig` and `.prettierrc`; fix markdown lint issues in `.md` files you edit.
- Ask before large refactors, architecture changes, new dependencies or breaking changes.

## Versions and changelog

- The version lives in `version.js` (`VERSION`, semver, and `BUILD_DATE`) and is logged to the console.
- **Always recommend bumping the version, in the same PR as the change** (not afterwards), together with the README and
  PR description checks. Rule of thumb: patch (fixes, tweaks), minor (features), major (breaking changes, e.g. URL
  parameters). Ask the user if unsure. Docs-only, tooling and CI changes need no bump, and one bump per PR is enough.
- A bump changes three places: `version.js`, every `?v=` in `index.html` (otherwise returning visitors get cached old
  files) and a new entry at the top of `CHANGELOG.md`. `.github/scripts/check_version.sh` compares them, also in CI.
  Template requests use `VERSION` automatically.
- The changelog is for the people using the tool: one short bullet per change they notice, no internals. The format is
  described at the top of the file.
- After the merge, `.github/workflows/tag.yml` tags the commit as `v<version>`. Never create these tags by hand.

## Git

Branch per change, PR to `main`, squash-merge. GitHub only allows squash merges and deletes the branch afterwards.

## Commits and pull requests

- Conventional Commits: `type(scope): subject`, English, imperative, no trailing period, first line max 72 characters.
  The scope is optional.
- Types: `feat` (new capability), `fix` (bug, security, runtime dependency update), `docs`, `refactor`, `perf`, `test`,
  `build` (toolchain, dev dependencies), `ci` (workflows, Renovate config), `style`, `revert`. Avoid `chore`; use it
  only if no other type fits.
- Breaking change: `!` after the type or scope, e.g. `feat(api)!: drop v1`.
- Dependency updates (Renovate): `fix(deps)` runtime, `build(deps)` dev dependencies and toolchain, `ci(deps)` GitHub
  Actions.
- The PR title becomes the squash commit on `main`, so it follows the same format; `pr_title.yml` checks it.
- PR description: compact, 2-6 lines or bullets with what and why and how it was verified. No filler sections.
