# Changelog

## Unreleased

- README rebuilt in the shape of a mature product page: centered logo,
  tagline, badges (release, license, CI, standard version, chapters, tests),
  quick navigation, quick start with real commands, paired titled
  screenshots, how it works, grouped features, the 41 chapters, installation
  options, configuration, operations and troubleshooting, development,
  architecture, security, about, references. New TyDesign logo in
  `assets/logo.svg` and `assets/logo.png`. Release notes for v3.2.2 prepared
  ready to paste in `RELEASE.md`. Standard unchanged (3.2.2).

## 3.2.2 — 2026-12-26

Three small fixes from the Windows audit of 3.2.1. No new chapters.

- Visual regression now pins the whole environment, including the OS:
  CI runs on the exact `ubuntu-24.04` runner (`PINNED_OS`), never
  `ubuntu-latest`, with Chromium 160.0.8195.19 and the bundled font.
  Baselines are made in that same environment and recorded in
  `tests/baselines/ENVIRONMENT.md`; the visual verdict is only
  authoritative there. On Windows the visual checks still differed
  (desktop 1.81%, phone 7.78%) because font rasterization differs
  between operating systems, so any other OS or browser now reports
  them as skipped with the diff shown, and `--update-baselines` is
  refused outside the pinned environment. CI never writes baselines.
  The visual shots also start from a fresh page state; the old phone
  baseline had a leftover toast in it. ADR 0008 records the decision.
- The keyboard focus ring has its own token, `focus-ring` (#2563EB),
  instead of the soft accent border at 1.42:1 on white. Proven by
  test at 5.17:1 on surface, 4.94:1 on background, 4.72:1 on
  surface-muted, and 3.43:1 or better on dark surfaces; the standard
  now requires at least 3:1 for the focus ring.
- Changing pagination page keeps keyboard focus on the active page
  button instead of dropping it when the buttons re-render, proven
  by keyboard tests for page buttons and Next.
- Suite is now 64 checks, all passing in the pinned environment with
  visual diff 0.00%. Screenshots regenerated and viewed one by one.

## 3.2.1 — 2026-12-26

Correctness fixes from running the suite on Windows with Edge
(43 of 45 passed; the two visual checks differed by renderer, and three
real bugs had slipped past the tests). No new chapters.

- Stat cards are counted from the same rows the list shows (Tersedia
  36, Perbaikan 6 of 60); the numbers were typed by hand and wrong
  (34 and 8). A new test asserts every card equals its filtered total.
- Sheet and dialog trap Tab and Shift+Tab inside the layer and return
  focus to the opener button after Esc or close. New keyboard tests
  prove both.
- The phone layout shows a title-meta-status list, not a table with
  hidden columns, per the operator phone standard. A new test asserts
  no table and a real list at phone width.
- Visual regression is pinned: Chromium 160.0.8195.19 in CI and in
  `PINNED_CHROMIUM`, plus a bundled gallery font (`examples/fonts/`,
  Latin subset of Noto Sans, OFL) and inline SVG icons, so baselines
  do not depend on machine fonts or symbol glyphs. On other browsers
  (Edge on Windows) visual checks report as skipped with the diff,
  never silently passed. Baselines are never auto-created or
  auto-updated, CI never writes them, and `--update-baselines` is
  refused off the pinned browser. README documents the Windows run.
- Baselines and screenshots regenerated deliberately for these
  intentional gallery changes, viewed one by one. Suite is now
  55 checks. ADR 0007 records the pinning decision.

## 3.2.0 — 2026-12-26

Implementation release: the standard now ships a working reference and
measurable checks, not only prose. No new chapters.

- `examples/index.html` is a real interactive gallery: viewport meta,
  media queries per device (phone, tablet portrait, desktop), real form
  inputs with icon-plus-message validation, working select/combo/radio/
  toggle/chip/segmented/checkbox/stepper/slider, clickable table
  pagination and stat-card filters, sticky header, collapse, sheet,
  dialog, toast, empty/loading/error states, and splash.
- Scrollbar exception applied in the gallery: wide tables and the log
  panel show a visible thin indicator instead of hiding everything.
- Tokens are generated from the DESIGN.md frontmatter
  (`tools/tokens.mjs` -> `examples/tokens.css`); tests fail on drift.
- Automated tests (`node tests/run.mjs`, 45 checks): token sync,
  contrast 4.5:1, responsive overflow at 320/390/768/1024/1440,
  keyboard focus and Esc, form messages and labels, pagination and
  filtering, visual regression desktop + phone (1.5% tolerance).
  CI runs the same suite with a headless Chrome shell.
- Checklist and skill scope the phone first-screen list and desktop
  sidebar rules to operator apps (chapter 31 app types).
- Screenshots regenerated from the interactive gallery; skill.yaml and
  RELEASE.md updated; ADR 0006 records the decision.

## 3.1.0 — 2026-12-26

Real-world behavior release, from a full read-through audit of v3.0.0.
DESIGN.md grows from 32 to 41 chapters.

- New chapters: app types (no forced dashboard), security UX, data
  transactions and edit conflicts, import/export, real device interaction,
  measured performance, page patterns, localization, AI interaction.
- Important rules are marked mandatory, default, or exception, with
  right/wrong examples and a way to test them.
- Fixes: form validation is no longer color-only (red border plus icon and
  short message); status-text tokens pass 4.5:1 (success-text 5.02:1,
  warning-text 5.02:1, info-text 5.93:1, danger-text 6.47:1 on white);
  scrollbars are no longer absolutely hidden (wide tables and
  hard-to-discover scroll areas get visible indicators); devices are
  tested beyond breakpoints (landscape phone, 320px, tablet with keyboard,
  400% zoom, virtual keyboard open); QA passes by criteria, not by a
  fixed ten rounds.
- Accessibility chapter now states WCAG 2.2 AA, color blindness, and
  320px reflow explicitly. Performance targets Core Web Vitals at p75:
  LCP ≤2.5s, INP ≤200ms, CLS ≤0.1.
- Skill, README, architecture, ADR 0005, and checklist updated.

## 3.0.0 — 2026-12-26

TyDesign becomes the combined standard: our product rules, the full UI/UX
Pro Max skill set, and Humanizer interface language, adopted and rewritten
into one DESIGN.md. Our rules win on conflict. See ADR 0004 and NOTICE.md.

- DESIGN.md grows from 26 to 32 chapters. New: human interface language,
  tokens/themes/technical styling, brand and logo, banners/covers/social
  photos/posters, slides and presentations, applied identity.
- Deepened in place: measured contrast and color-not-only, tabular numbers,
  trustworthy navigation, sortable tables, forgiving forms, polite floating
  layers, honest charts and maps, performance outcomes, interruptible
  motion, one icon language, measurable accessibility.
- Skill, README, architecture, and checklist updated to the combined
  standard. Attribution for UI/UX Pro Max and Humanizer in NOTICE.md.

## 2.1.0 — 2026-12-26

First TyDesign packaging, carrying DESIGN.md version 2.1.0.

- Complete general design standard, 26 chapters: tokens, devices, sticky
  header, no duplicate labels, tables vs lists, pagination and server-side
  thresholds, input decision tree, forms, components, scroll/collapse,
  motion, states, accessibility, PWA splash screen, process and QA,
  do/don't, final checklist.
- Agent skill in `skills/tydesign/` pointing at the same DESIGN.md.
- Live component gallery in `examples/` and screenshots in `assets/`.
- Architecture notes and ADR 0001-0003.
