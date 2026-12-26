# Release steps

The repository is live at
https://github.com/alfisyahry/tydesign-design-system-ui-ux-standard and text
files are pushed through the Lazycoder account (`alfisyahry`) with the Muse
GitHub integration. That integration can read releases and tags but cannot
create them, so each GitHub Release is created by the account owner from the
ready-to-paste notes below. It takes about a minute.

## GitHub metadata, ready to copy

- Repository name: `tydesign-design-system-ui-ux-standard`
- Visibility: public
- Description: `TyDesign: a complete design system and UI/UX behavior standard in one DESIGN.md. 41 chapters, design tokens, per-device layout, tables vs lists, pagination thresholds, input decision tree, edit conflicts, import/export, WCAG 2.2 AA, measured performance, interactive gallery, 64 automated checks, agent skill.`
- Topics: `tydesign, tylix, design-system, ui-ux, design-standard, design-tokens, pwa, mobile-first, accessibility, agent-skill`

## Create the v3.2.2 release (owner, about one minute)

1. Open https://github.com/alfisyahry/tydesign-design-system-ui-ux-standard/releases
   and choose **Draft a new release**.
2. Tag: type `v3.2.2` and choose **Create new tag: v3.2.2 on publish**.
   Target: `main`.
3. Title: paste the title below.
4. Notes: paste the notes below as-is.
5. Publish. The release badge in the README lights up on its own after that.

### Title, ready to paste

```
TyDesign v3.2.2: pinned visual environment, visible focus ring, pagination focus
```

### Notes, ready to paste

```markdown
TyDesign is a complete design system and UI/UX behavior standard in one
`DESIGN.md`: 41 chapters, tokens in the frontmatter, an interactive gallery,
an agent skill, and 64 automated checks. It answers the questions screens
actually fail on: table or list, page sizes and server-side thresholds,
select vs combo vs radio vs toggle, edit conflicts between two employees,
partial imports, expired sessions, virtual keyboards, WCAG 2.2 AA, and
Core Web Vitals targets.

## What is in 3.2.2

Three small fixes from running the test suite on Windows:

- Visual regression pins the whole environment, including the OS. CI runs
  on the exact `ubuntu-24.04` runner with Chromium 160.0.8195.19 and the
  bundled gallery font. Baselines are made in that same environment; on any
  other OS or browser the visual checks report as skipped with the diff
  shown, and CI never writes baselines.
- The keyboard focus ring has its own token (`focus-ring`, #2563EB) proven
  at 3:1 or better, replacing a soft border color that measured 1.42:1.
- Changing pagination page keeps keyboard focus on the active page button.

Suite: 64 checks, all passing in the pinned environment, visual diff 0.00%.

## Since 3.0.0

- 3.1.0 added the real-world behavior chapters: app types, security UX, data
  transactions with edit conflicts, import/export, real device interaction,
  measured performance, page patterns, localization, AI interaction.
  Rules gained levels (mandatory, default, exception) with correct/wrong
  examples and a way to test each important rule. Status-text tokens now
  measure 4.5:1 or better; scrollbars are no longer hidden where scrolling
  is hard to discover; QA passes by criteria, not by counting rounds.
- 3.2.0 made the gallery truly interactive and responsive, generated its
  tokens from `DESIGN.md`, and added automated tests for contrast,
  responsiveness, keyboard, forms, behavior, and visual regression.
- 3.2.1 fixed stat cards counted from the same data as the list, focus
  trapped in sheet and dialog and returned to the opener, and the phone
  showing a title-meta-status list instead of a table with hidden columns.

## Use it

Copy `DESIGN.md` into your project and set the accent tokens, or install
`skills/tydesign/` as an agent skill next to it. Open
`examples/index.html` to click through the gallery, and run
`node tests/run.mjs` for the checks.

The standard text is Indonesian; tokens, thresholds, and structure are
language-neutral, and the README covers the full scope in English.

MIT licensed. Attribution for adopted sources is in `NOTICE.md`.
```

## Current release checklist: 3.2.2

Before pushing a release:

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
6. Push the text files, verify CI, then create the GitHub Release from
   notes prepared here. Image files (PNG) cannot go through the connector;
   they travel in the complete zip and are uploaded by the owner, while
   SVG assets are text and push normally.
