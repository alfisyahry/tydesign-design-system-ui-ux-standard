# TyDesign — Design System and UI/UX Standard

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Chapters](https://img.shields.io/badge/DESIGN.md-32%20chapters-2563EB.svg)](DESIGN.md)
[![Agent skill](https://img.shields.io/badge/agent%20skill-included-2563EB.svg)](skills/tydesign/SKILL.md)

Most design systems tell you what a button looks like. They rarely tell you
when a table should become a list, when pagination has to move to the
server, or whether a choice belongs in a select box, a combo box, radio
buttons, or a toggle. Those are the decisions that make an app feel right
or feel crowded, and they usually get answered differently on every screen.

TyDesign answers them in one place. It is a complete, general design system
and UI/UX standard for web apps and PWAs, written as a single
[`DESIGN.md`](DESIGN.md) with design tokens in the frontmatter and 32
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
  hidden scrollbars, collapse for long panels, stat cards that filter on
  tap, empty, loading, error, and offline states.
- **Motion with manners.** Shared element, spring, morph, stagger, and
  exit animations that can be interrupted, plus reduced motion.
- **PWA done properly.** Splash screen, maskable icons, install prompt,
  offline behavior, and update notices.
- **Human interface language.** Labels, buttons, errors, empty states, and
  toasts written the way people talk, without changing the facts.
- **Brand, banners, slides, and applied identity**, so the product and
  everything around it stay in one visual language.
- **A final checklist** you run page by page before shipping.

## The 32 chapters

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
| 31 | Do and Don't |
| 32 | Final per-page checklist |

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
chapter 32 checklist before you ship the page. If a product needs to break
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
    H --> I[Chapter 32 checklist, screenshots on phone and desktop]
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

[`examples/index.html`](examples/index.html) is a live component gallery
built to this standard: desktop sidebar with stat cards, table, and
pagination; phone navigation and lists; every input type; form states;
sheet, dialog, and toast; empty, loading, and offline states; collapse;
and the PWA splash screen. Open it in a browser and resize the window to
watch the layout change per device.

## Repository layout

```
DESIGN.md                 the standard, single source of truth
skills/tydesign/          agent skill that applies the standard
examples/index.html       live component gallery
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
