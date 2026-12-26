# Release steps

TyDesign is prepared locally and pushed through the Lazycoder account
(`alfisyahry`) once the empty repository exists. The Muse GitHub integration
can read and write existing repositories but cannot create one, so the empty
repository is created by the account owner.

## GitHub metadata, ready to copy

- Repository name: `tydesign-design-system-ui-ux-standard`
- Visibility: public
- Description: `TyDesign — a complete general design system and UI/UX standard in one DESIGN.md: design tokens, per-device layout, tables vs lists, pagination and server-side thresholds, input decision tree, sticky header, hidden scrollbars, motion, PWA splash screen, plus an agent skill.`
- Topics: `tydesign, tylix, design-system, ui-ux, design-standard, design-tokens, pwa, mobile-first, accessibility, agent-skill`

## Steps

1. Create an empty public repository named
   `tydesign-design-system-ui-ux-standard` under `alfisyahry`. Do not check
   "Add a README" or any template file; the repository must be empty.
2. Make sure the Muse GitHub app has access to the new repository
   (automatic if installation covers all repositories; otherwise add it
   under GitHub Settings, Applications, Muse, Configure).
3. Tell Muse the repository exists. Muse then pushes this folder through
   the `alfisyahry` account, sets the description and topics above, and
   verifies the contents and a green CI run.
4. Later releases: bump the version in `DESIGN.md` frontmatter and
   `CHANGELOG.md` together, record decision changes as new ADRs, and push
   through the same account.

## Current release: 3.2.2

Pinned visual environment including the OS, visible focus ring, and pagination focus. Before pushing a release:

1. `node tools/tokens.mjs` — regenerate gallery tokens from DESIGN.md.
2. `node tests/run.mjs` — all 64 checks pass in the pinned
   environment (ubuntu-24.04 + Chromium 160.0.8195.19 + bundled font);
   visual checks skip with a shown diff on any other OS or browser,
   including Windows.
3. `node tools/screenshots.mjs` — regenerate `assets/` from the gallery,
   then view every screenshot one by one.
4. Update visual baselines only deliberately, in the pinned
   environment, after viewing screenshots:
   `node tests/run.mjs --update-baselines`. Never let CI or a
   different OS/browser rewrite baselines.
5. Bump the version in `DESIGN.md`, `CHANGELOG.md`, README badge, and
   `skills/tydesign/skill.yaml` description together.
