# TyDesign — Design System and UI/UX Standard

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Chapters](https://img.shields.io/badge/DESIGN.md-41%20chapters-2563EB.svg)](DESIGN.md)
[![Agent skill](https://img.shields.io/badge/agent%20skill-included-2563EB.svg)](skills/tydesign/SKILL.md)
[![Version](https://img.shields.io/badge/version-3.2.2-2563EB.svg)](CHANGELOG.md)

**Your app does not feel cramped because of the colors. It feels cramped
because nobody decided when a table becomes a list, how many rows a page
holds before pagination moves to the server, or whether a choice belongs
in a select box, a combo box, radio buttons, or a toggle.**

Every design system shows you a button. Almost none of them answer the
questions that actually decide whether a screen feels right:

- Two employees edit the same item at the same time. What does the second
  one see — a silent overwrite, or a clear comparison?
- An import finishes with 312 rows in and 8 rejected. Where does the user
  see which 8, and how do they fix them without starting over?
- The session expires halfway through a long form. Is the typing gone?
- The phone keyboard opens and covers the save button. Then what?
- A stat card says 34, the list under it shows 36. Which one is lying?

TyDesign answers all of these, in writing, with thresholds you can check.
It is a complete design system **and** UI/UX behavior standard for web
apps and PWAs: one [`DESIGN.md`](DESIGN.md), design tokens in the
frontmatter, 41 chapters of rules, an interactive component gallery, an
agent skill, and 64 automated checks that fail when the standard is
broken.

Change one accent token family and the same rules carry a different
brand. The standard is general on purpose: it belongs to no single
product, and it never forces a dashboard layout onto a landing page, an
editor, or an analytics tool.

Part of **Tylix**. The standard text is Indonesian, written in plain
human language. The tokens, thresholds, and structure work in any
language.

## Who this is for

- **Product teams** whose screens keep coming back "too crowded", with
  duplicate labels, headers that scroll away, and phone layouts that are
  just desktop layouts made smaller.
- **Solo builders and indie hackers** who want operator-grade apps —
  inventory, tickets, dashboards, admin tools — without re-deciding the
  same layout questions on every screen.
- **Anyone building with AI agents.** TyDesign ships as an agent skill,
  so every agent on the project reads the same standard, applies the same
  thresholds, and checks its own work against the same checklist. Same
  input, same result — that is the point.

## Why TyDesign is different

Most design systems stop at components. TyDesign covers the behavior
around them:

- **Real-world behavior, not just looks.** WCAG 2.2 AA accessibility,
  security UX (login, SSO, MFA, expired sessions that keep your typing,
  permissions, privacy), data transactions with edit conflicts shown as a
  field-by-field comparison instead of silent overwrites, import/export
  with preview, duplicate detection, and partial results with a
  downloadable error report, device interaction (virtual keyboard, safe
  area, camera and QR with a manual fallback, printers that fail without
  hanging), measured performance, page patterns, localization, and AI
  interaction where results stay suggestions with sources and a manual
  fallback.
- **Decisions with numbers.** Table or list, pagination sizes, when
  search and sorting move to the server, and an input decision tree
  covering select, combo box, radio, toggle, chip, segmented control,
  checkbox, stepper, and slider. Every threshold is stated, so two
  people — or two agents — reach the same answer.
- **Rules with levels.** Important rules are marked **mandatory**,
  **default**, or **exception**. Defaults can be overridden with a
  recorded decision; mandatory rules cannot. App types are distinguished
  in chapter 31, so operator rules (list first on the phone, sidebar on
  desktop) apply to operator apps, not to everything.
- **Right, wrong, and how to test.** Important rules carry a correct
  example, a wrong example, and a concrete way to verify them — including
  a grayscale check for color-only validation and a 320px reflow check.
- **Layout per device, honestly.** Phone, tablet portrait as a big phone,
  tablet landscape as a compact desktop, laptop, and wide desktop each
  get their own layout. Nothing is a shrunken desktop. Devices are tested
  beyond breakpoints: phone landscape, small screens, tablet with a
  keyboard, 400% zoom, and the screen while the virtual keyboard is open.
- **Accessibility with proof.** Text contrast at 4.5:1 or better,
  including dedicated status-text tokens (success 5.02:1, warning 5.02:1,
  info 5.93:1, danger 6.47:1 on white), a focus ring at 3:1 or better,
  keyboard navigation with focus trapped in sheets and dialogs and
  returned to the opener, color-blind-safe status (never color alone:
  red border plus icon plus a plain message), and reflow at 320px.
- **Performance as a target, not a hope.** Core Web Vitals at the 75th
  percentile: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 — with rules for slow
  networks and low-end devices.
- **Human interface language.** Labels, buttons, errors, empty states,
  and toasts written the way people talk, without changing the facts. No
  decorative subtext, no eyebrow labels, no "(optional)".
- **The details people notice.** Sticky headers, no duplicate labels or
  numbers, scroll indicators where scrolling is hard to discover (wide
  tables and log panels keep a visible indicator — scrollbars are not
  blindly hidden everywhere), collapse for long panels, stat cards that
  filter on tap and are counted from the same data as the list under
  them, empty, loading, error, and offline states.
- **Motion with manners.** Shared element, spring, morph, stagger, and
  exit animations that can be interrupted, plus reduced motion.
- **PWA done properly.** Splash screen that matches the app background so
  there is no flash, maskable icons, install prompt inside the popup
  (never "open your browser menu"), honest offline behavior, and update
  notices that do not lose data.
- **Brand, banners, slides, and applied identity**, so the product and
  everything around it stay in one visual language.
- **A final checklist** you run page by page before shipping, and QA
  judged by explicit pass criteria — not by counting rounds.

## The 41 chapters

| # | Chapter |
|---|---------|
| 1 | Core principles: not cramped, human language, one function one place |
| 2 | Devices defined, fit-to-screen |
| 3 | Color and theme |
| 4 | Typography, text, and language |
| 5 | Spacing, shape, elevation |
| 6 | Navigation and sticky header |
| 7 | Cards and stat cards |
| 8 | List, card list, or table |
| 9 | Tables |
| 10 | Pagination and server-side thresholds |
| 11 | Search, filters, sorting |
| 12 | Forms |
| 13 | Input choices |
| 14 | Buttons and actions |
| 15 | Chips, badges, avatars, progress |
| 16 | Tabs, accordion, collapse, floating layers |
| 17 | Charts, calendars, timelines |
| 18 | Empty, loading, error, offline states |
| 19 | Scroll and collapse |
| 20 | Motion |
| 21 | Icons |
| 22 | Accessibility |
| 23 | PWA: splash screen, icons, install, offline, updates |
| 24 | Process: samples, references, regressions, QA |
| 25 | Human interface language |
| 26 | Tokens, themes, and technical styling |
| 27 | Brand and logo |
| 28 | Banners, covers, social photos, and posters |
| 29 | Slides and presentations |
| 30 | Applied identity |
| 31 | App types: same standard, no forced dashboard |
| 32 | Security UX: login, sessions, permissions, privacy |
| 33 | Data transactions: failure, conflicts, duplicates, undo |
| 34 | Import and export |
| 35 | Real device interaction: keyboard, safe area, camera, printer |
| 36 | Measured performance (Core Web Vitals) |
| 37 | Page patterns |
| 38 | Localization: time zones, currency, RTL |
| 39 | AI interaction: suggestions, sources, manual fallback |
| 40 | Do and Don't |
| 41 | Final per-page checklist |

## See it working, not just described

![Desktop: sidebar, stat cards, table, pagination](assets/desktop.png)

| Phone | Inputs | Sticky header |
|---|---|---|
| ![Phone](assets/phone.png) | ![Inputs](assets/inputs.png) | ![Sticky header](assets/sticky.png) |

| Form | Sheet and dialog | States |
|---|---|---|
| ![Form](assets/form.png) | ![Sheet](assets/sheet.png) | ![States](assets/states.png) |

| Collapse | PWA splash |
|---|---|
| ![Collapse](assets/collapse.png) | ![Splash](assets/splash.png) |

[`examples/index.html`](examples/index.html) is a real interactive
gallery, not a mockup. Open it in a browser, resize the window, and try
things: stat cards filter the table and their numbers always match the
list, pagination clicks through 60 rows and keeps keyboard focus on the
active page button, the form validates with an icon and a plain message
without losing your typing, every input type works (select, combo,
radio, toggle, chip, segmented, checkbox, stepper, slider), and sheet,
dialog, toast with undo, collapse, screen states, and splash all run.
On the phone the table becomes a title-meta-status list, the way the
standard says an operator app should behave. Wide tables and the log
panel keep a visible scroll indicator, per the chapter 19 exception.

Gallery tokens are generated from the `DESIGN.md` frontmatter
(`node tools/tokens.mjs` writes `examples/tokens.css`), so the demo can
never drift from the standard. One source of truth, enforced by a test.

## Proven by tests, not by claims

```bash
node tests/run.mjs
```

64 checks, no dependencies beyond Node and a Chrome binary
(`CHROME_BIN` if it is not on the usual paths): token sync, text
contrast at 4.5:1 or better, focus-ring contrast at 3:1 or better, no
horizontal overflow at 320/390/768/1024/1440px, keyboard focus, focus
trapped in sheet and dialog and returned to the opener on Esc, form
error messages and connected labels, pagination and filtering behavior
with keyboard focus kept on the active page button, stat-card numbers
equal to their filtered list totals, the phone layout showing a
title-meta-status list instead of a table, and visual regression for
desktop and phone against baselines with a 1.5% pixel tolerance. CI
runs the same suite on every push.

Visual regression is pinned to one whole environment, not only a
browser version: the exact CI runner OS **ubuntu-24.04** (`PINNED_OS`
in `tests/run.mjs`, never `ubuntu-latest`), Chromium **160.0.8195.19**
(`PINNED_CHROMIUM`, installed exactly in CI), and a bundled gallery
font (`examples/fonts/`, a Latin subset of Noto Sans under the SIL
Open Font License), not whatever fonts a machine happens to have.
Baselines are made in that same environment and recorded in
`tests/baselines/ENVIRONMENT.md`; the visual verdict is only
authoritative there. On any other OS or browser the visual checks
report as skipped with the diff shown. That is expected on Windows,
even with the pinned Chromium: font rasterization differs between
operating systems, so a few percent of pixel diff there does not mean
the gallery changed. CI provides the authoritative visual verdict on
every push. Baselines are never auto-created, auto-updated, or
written by CI; a missing baseline fails the suite. A failing visual
test is a signal, never something to silence by regenerating baselines.

On Windows, run the suite for the functional checks; the two visual
checks will report as skipped with their diff:

```powershell
node tests/run.mjs
```

Update visual baselines only deliberately, in the pinned environment
above, after viewing the screenshots one by one:
`node tests/run.mjs --update-baselines`. The command is refused
outside that environment.

## Use it in a project

Copy [`DESIGN.md`](DESIGN.md) into your project root, then set your brand
color in the frontmatter:

```yaml
colors:
  accent: "#2563EB"        # your product color
  accent-hover: "#1D4ED8"
  accent-active: "#1E40AF"
  accent-soft: "#EFF6FF"
  accent-border: "#BFDBFE"
  on-accent: "#FFFFFF"
```

Everything else stays. Build each screen against the rules, then run the
chapter 41 checklist before you ship the page. If a product needs to
break a default threshold, write the decision down instead of drifting
quietly — that is what the mandatory/default/exception levels are for.

## Use it as an agent skill

Copy [`skills/tydesign/`](skills/tydesign/SKILL.md) into your agent's
skills folder. The skill makes the agent read `DESIGN.md` before any
UI/UX work, apply the core rules, distinguish the app type before
choosing a layout, and check the result against the checklist. The
skill points back to the same `DESIGN.md`, so there is one source to
maintain. The reasoning is recorded in
[ADR 0003](docs/adr/0003-design-md-plus-skill-one-source.md).

This is where TyDesign pays off fastest: give the same standard to every
agent on the project and the screens stop drifting apart — same
thresholds, same input choices, same phone behavior, same checklist.

## How a screen gets built

```mermaid
flowchart TD
    A[New screen or redesign] --> B[Read DESIGN.md tokens and rules]
    B --> C{Which app type and device?}
    C -->|Operator, phone / tablet portrait| D[Native mobile layout: bottom nav, list first, sheet]
    C -->|Operator, tablet landscape / desktop| E[Collapsible sidebar, table allowed, sticky header]
    C -->|Landing, editor, analytics, public| F[Layout for that app type, chapter 31]
    D --> G[Choose components by the decision rules]
    E --> G
    F --> G
    G --> H[Build with tokens, one accent, no duplicate labels]
    H --> I[Empty, loading, error, offline states]
    I --> J[Chapter 41 checklist, screenshots on phone and desktop]
    J -->|Finding| G
    J -->|Clean| K[Ship]
```

## Repository layout

```
DESIGN.md                 the standard, single source of truth
skills/tydesign/          agent skill that applies the standard
examples/index.html       interactive component gallery
examples/tokens.css       generated from DESIGN.md, do not edit
examples/fonts/           bundled pinned gallery font (OFL)
tools/tokens.mjs          token sync from DESIGN.md frontmatter
tools/screenshots.mjs     regenerate assets/ from the gallery
tests/run.mjs             automated standard tests (64 checks)
docs/ARCHITECTURE.md      how the standard is structured, with diagrams
docs/adr/                 decision records
NOTICE.md                 sources and attribution
CHANGELOG.md              version history
RELEASE.md                release steps and GitHub metadata
```

## Where it came from

TyDesign combines three sources into one standard, rewritten in our own
words. Where they conflict, our product rules win. The merge is recorded
in [ADR 0004](docs/adr/0004-merge-ui-ux-pro-max-and-humanizer.md).

- Our own rules, mapped from real revision rounds on production apps:
  screens rejected as cramped, duplicate labels, missing sticky headers,
  phone layouts that ignored the phone. The behavior chapters came from
  auditing the standard against real use — edit conflicts, partial
  imports, expired sessions, virtual keyboards.
- [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
  by Next Level Builder (MIT): the core skill and its ui-styling, design,
  design-system, brand, banner-design, and slides bundles, adopted across
  the chapters and adjusted to our rules.
- [Humanizer](https://github.com/blader/humanizer) by Siqi Chen (MIT):
  plain-language rules applied to interface text in chapter 25.

Full attribution lives in [NOTICE.md](NOTICE.md).

## Honest limits

- TyDesign is a standard, not a component library. It ships rules,
  tokens, an interactive gallery, and tests. You implement it in your
  stack.
- The standard text is Indonesian. The tokens, thresholds, and structure
  are language-neutral, and this README covers the full scope in English.
- Thresholds for pagination, server-side work, and input counts are
  defaults proven in daily product work. A product may override one with
  a recorded decision; mandatory rules (accessibility, no silent
  overwrites, honest states) stay.
- The visual-regression verdict is authoritative only in the pinned CI
  environment, for the reasons explained under Tests.

## License

MIT. See [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md).
