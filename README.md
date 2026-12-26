# TyDesign — Design System and UI/UX Standard

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Chapters](https://img.shields.io/badge/DESIGN.md-41%20chapters-2563EB.svg)](DESIGN.md)
[![Agent skill](https://img.shields.io/badge/agent%20skill-included-2563EB.svg)](skills/tydesign/SKILL.md)
[![Version](https://img.shields.io/badge/version-3.2.2-2563EB.svg)](CHANGELOG.md)

Most design systems tell you what a button looks like. They rarely tell you
when a table should become a list, when pagination has to move to the
server, or whether a choice belongs in a select box, a combo box, radio
buttons, or a toggle. Those are the decisions that make an app feel right
or feel crowded, and they usually get answered differently on every screen.

TyDesign answers them in one place. It is a complete, general design system
and UI/UX standard for web apps and PWAs, written as a single
[`DESIGN.md`](DESIGN.md) with design tokens in the frontmatter and 41
chapters of rules. The rules came from daily product work: screens that
felt cramped, labels that showed up twice, headers that scrolled away,
phone layouts that were just desktop layouts made smaller. Each rule has a
threshold you can check and a short example of when it applies.

The standard is general on purpose. It does not belong to one product.
Change one accent token family and the same rules carry a different brand.

Part of **Tylix**. The standard text is Indonesian, written in plain human
language. The tokens, thresholds, and structure work in any language.

## What you get

- **Design tokens** for color, typography, spacing, radius, shadow,
  breakpoints, and motion. Light neutrals, one replaceable accent, status
  colors that only mean status.
- **Layout per device.** Phone, tablet portrait as a big phone, tablet
  landscape as a compact desktop, laptop, and wide desktop each get their
  own layout. Nothing is a shrunken desktop.
- **Decisions with thresholds.** Table or list, pagination sizes, when
  search and sorting move to the server, and an input decision tree that
  covers select, combo box, radio, toggle, chip, segmented control,
  checkbox, stepper, and slider.
- **The details people notice.** Sticky headers, no duplicate labels,
  scroll indicators where scrolling is hard to discover, collapse for long panels, stat cards that filter on
  tap, empty, loading, error, and offline states.
- **Motion with manners.** Shared element, spring, morph, stagger, and
  exit animations that can be interrupted, plus reduced motion.
- **PWA done properly.** Splash screen, maskable icons, install prompt,
  offline behavior, and update notices.
- **Human interface language.** Labels, buttons, errors, empty states, and
  toasts written the way people talk, without changing the facts.
- **Brand, banners, slides, and applied identity**, so the product and
  everything around it stay in one visual language.
- **Real-world behavior.** WCAG 2.2 AA accessibility, security UX (login,
  SSO, MFA, expired sessions, permissions, privacy), data transactions with
  edit conflicts shown as a comparison instead of silent overwrites,
  import/export with preview and partial results, device interaction
  (virtual keyboard, safe area, camera/QR, printers), measured performance
  (Core Web Vitals at the 75th percentile), page patterns, localization,
  and AI interaction where results stay suggestions with sources.
- **Rules with levels.** Important rules are marked mandatory, default, or
  exception, with right/wrong examples and a way to test them. App types
  are distinguished, so a dashboard layout is never forced onto a landing
  page, editor, or analytics tool.
- **A final checklist** you run page by page before shipping.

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
chapter 41 checklist before you ship the page. If a product needs to break
a threshold, write the decision down instead of drifting quietly.

## Use it as an agent skill

Copy [`skills/tydesign/`](skills/tydesign/SKILL.md) into your agent's skills
folder. The skill makes the agent read `DESIGN.md` before any UI/UX work,
apply the core rules, and check the result against the checklist. The skill
points back to the same `DESIGN.md`, so there is one source to maintain.
The reasoning is recorded in
[ADR 0003](docs/adr/0003-design-md-plus-skill-one-source.md).

## How a screen gets built

```mermaid
flowchart TD
    A[New screen or redesign] --> B[Read DESIGN.md tokens and rules]
    B --> C{Which device?}
    C -->|Phone / tablet portrait| D[Native mobile layout: bottom nav, list first, sheet]
    C -->|Tablet landscape / desktop| E[Collapsible sidebar, table allowed, sticky header]
    D --> F[Choose components by the decision rules]
    E --> F
    F --> G[Build with tokens, one accent, no duplicate labels]
    G --> H[Empty, loading, error, offline states]
    H --> I[Chapter 41 checklist, screenshots on phone and desktop]
    I -->|Finding| G
    I -->|Clean| J[Ship]
```

## See the components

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
things: stat cards filter the table, pagination clicks through 60 rows,
the form validates with an icon and a plain message, every input type
works (select, combo, radio, toggle, chip, segmented, checkbox, stepper,
slider), and sheet, dialog, toast, collapse, screen states, and splash
all run. Wide tables and the log panel keep a visible scroll indicator,
per the chapter 19 exception.

Gallery tokens are generated from the `DESIGN.md` frontmatter
(`node tools/tokens.mjs` writes `examples/tokens.css`), so the demo can
never drift from the standard.

## Tests

```bash
node tests/run.mjs
```

64 checks, no dependencies beyond Node and a Chrome binary
(`CHROME_BIN` if it is not on the usual paths): token sync, text
contrast at 4.5:1 or better, focus-ring contrast at 3:1 or better, no horizontal overflow at
320/390/768/1024/1440px, keyboard focus, focus trapped in sheet and
dialog and returned to the opener on Esc, form error messages and
connected labels, pagination and filtering behavior with keyboard focus kept on the
active page button, stat-card numbers
equal to their filtered list totals, the phone layout showing a
title-meta-status list instead of a table, and visual regression for
desktop and phone against baselines with a 1.5% pixel tolerance. CI
runs the same suite.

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
written by CI; a missing baseline fails the suite.

On Windows, run the suite for the functional checks; the two visual
checks will report as skipped with their diff:

```powershell
node tests/run.mjs
```

Update visual baselines only deliberately, in the pinned environment
above, after viewing the screenshots one by one:
`node tests/run.mjs --update-baselines`. The command is refused
outside that environment.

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

- Our own rules, mapped from real revision rounds on production apps.
- [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
  by Next Level Builder (MIT): the core skill and its ui-styling, design,
  design-system, brand, banner-design, and slides bundles, adopted across
  the chapters and adjusted to our rules.
- [Humanizer](https://github.com/blader/humanizer) by Siqi Chen (MIT):
  plain-language rules applied to interface text in chapter 25.

Full attribution lives in [NOTICE.md](NOTICE.md).

## Honest limits

- TyDesign is a standard, not a component library. It ships rules, tokens,
  and examples. You implement it in your stack.
- The standard text is Indonesian. The tokens, thresholds, and structure
  are language-neutral.
- Thresholds for pagination, server-side work, and input counts are
  defaults proven in daily product work. A product may override one with a
  recorded decision.

## License

MIT. See [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md).
