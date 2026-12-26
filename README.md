<div align="center">

<img src="assets/logo.svg" alt="TyDesign logo" width="120" height="120">

# TyDesign

**A design standard that answers the questions screens actually fail on.**

One `DESIGN.md`, 41 chapters, design tokens in the frontmatter, an interactive
gallery you can click through, and 64 automated checks. Built for web apps and
PWAs, and for the AI agents that now build a lot of them.

[![Release](https://img.shields.io/github/v/release/alfisyahry/tydesign-design-system-ui-ux-standard?label=release&color=2563EB)](https://github.com/alfisyahry/tydesign-design-system-ui-ux-standard/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-2563EB.svg)](LICENSE)
[![CI](https://github.com/alfisyahry/tydesign-design-system-ui-ux-standard/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/alfisyahry/tydesign-design-system-ui-ux-standard/actions/workflows/ci.yml)
[![Standard](https://img.shields.io/badge/standard-3.2.2-2563EB.svg)](CHANGELOG.md)
[![Chapters](https://img.shields.io/badge/DESIGN.md-41%20chapters-2563EB.svg)](DESIGN.md)
[![Tests](https://img.shields.io/badge/tests-64%20checks-2563EB.svg)](#development)

[Quick start](#quick-start) · [Screenshots](#screenshots) · [How it works](#how-it-works) · [Features](#features) · [Installation](#installation) · [Configuration](#configuration) · [Security](#security)

</div>

---

Most design systems show you a button. Then your team still has to decide, on
every screen, when a table should become a list, how many rows a page holds
before search moves to the server, and whether a choice belongs in a select
box, a combo box, radio buttons, or a toggle. Nobody writes those answers
down, so every screen answers them differently. That is usually why an app
feels cramped. It is rarely the colors.

TyDesign writes the answers down. It started as the house rules for a set of
production operator apps (inventory, tickets, dashboards) that kept coming
back with the same complaints: too crowded, labels duplicated, headers that
scroll away, phone layouts that were just desktop layouts made smaller. The
rules that survived those revision rounds became a general standard. It
belongs to no single product, and changing one accent token family rebrands
it.

- **Decisions with numbers.** Table or list, page sizes, server-side
  thresholds, an input decision tree. Two people reading the same chapter
  reach the same answer. Two agents do too.
- **Behavior, not just looks.** What the second employee sees when two people
  edit the same item. Where the 8 rejected rows of an import go. Whether a
  session expiring mid-form eats your typing. (It must not.)
- **Rules with levels.** Mandatory, default, or exception, marked in the text.
  A default can be overridden with a recorded decision. A mandatory rule
  cannot, and the standard says which is which.
- **No forced dashboard.** Chapter 31 separates app types. Operator rules
  like "list first on the phone, sidebar on desktop" apply to operator apps.
  A landing page, an editor, and an analytics tool get their own shape.
- **Proof you can run.** The gallery is a real interactive page, its tokens
  are generated from `DESIGN.md`, and 64 checks fail when the standard and
  the demo drift apart. Contrast numbers are computed, not eyeballed.

> **First time here?** Open [`examples/index.html`](examples/index.html) in a
> browser and resize the window. Five minutes of clicking explains the
> standard faster than reading about it. Then read chapter 1 and chapter 31
> of [`DESIGN.md`](DESIGN.md), in that order.

## Quick start

```bash
git clone https://github.com/alfisyahry/tydesign-design-system-ui-ux-standard.git
cd tydesign-design-system-ui-ux-standard

# 1. Click through the interactive gallery (no build step, no server needed)
open examples/index.html        # macOS; on Windows: start examples\index.html

# 2. Run the automated checks (Node + a Chrome binary, nothing to install)
node tests/run.mjs

# 3. Use the standard in your own project
cp DESIGN.md /path/to/your-project/
```

Then set your brand color in the frontmatter of your copy:

```yaml
colors:
  accent: "#2563EB"        # your product color
  accent-hover: "#1D4ED8"
  accent-active: "#1E40AF"
  accent-soft: "#EFF6FF"
  accent-border: "#BFDBFE"
  on-accent: "#FFFFFF"
```

That is the whole setup. Build each screen against the rules, run the
chapter 41 checklist before the page ships, and write down any default you
choose to break. If you build with AI agents, also copy
[`skills/tydesign/`](skills/tydesign/SKILL.md) into your agent's skills
folder; see [Installation](#installation).

> **The standard text is Indonesian.** It was written in plain, everyday
> language on purpose, because interface text rules only work if people
> actually read them. The tokens, thresholds, chapter structure, and this
> README carry the full scope in English, and the numbers need no
> translation.

## Screenshots

Everything below is the gallery in `examples/index.html`, screenshotted as-is.
Stat cards filter the table, pagination clicks through 60 rows, the form
validates, every input type works. Nothing here is a mockup.

| Desktop: stat cards that filter, table, pagination | Phone: the same data as a title, meta, status list |
|---|---|
| ![Desktop gallery](assets/desktop.png) | ![Phone gallery](assets/phone.png) |

| Form errors: red border, icon, and a plain message | Every input type, ready to try |
|---|---|
| ![Form validation](assets/form.png) | ![Input choices](assets/inputs.png) |

| Sticky header while the table scrolls | Sheet, with focus trapped inside |
|---|---|
| ![Sticky header](assets/sticky.png) | ![Sheet](assets/sheet.png) |

| Empty, loading, and error states | Collapse for long panels |
|---|---|
| ![Screen states](assets/states.png) | ![Collapse](assets/collapse.png) |

| PWA splash screen, matched to the app background |
|---|
| ![PWA splash](assets/splash.png) |

Two details worth zooming into. The stat cards read 60, 36, 18, 6, and those
numbers are counted from the same rows the list shows, because an early
version typed them by hand and got 34 and 8. A test now fails if a card and
its filtered list ever disagree again. And on the phone there is no table
with hidden columns. The standard says an operator app shows a list there, so
the gallery shows a list.

## How it works

### One file is the source of truth

`DESIGN.md` holds the tokens in its frontmatter and the rules in 41 chapters.
The gallery does not keep its own copy of the colors: `node tools/tokens.mjs`
reads the frontmatter and writes `examples/tokens.css`, and a test fails if
the gallery drifts from the tokens. The agent skill points back to the same
file. One place to change, three places that follow.

### Rules carry a level

Important rules are marked **[WAJIB]** (mandatory), **[BAWAAN]** (default),
or **[PENGECUALIAN]** (exception). Unmarked rules are defaults.

- **Mandatory** rules protect people: accessibility, no silent overwrites,
  honest empty and error states, focus that never gets lost. These do not
  bend for taste.
- **Defaults** are the numbers: 25 rows per page on desktop, search moves to
  the server past 500 rows, a select box holds 6 to 15 options. A product
  may override one, with the decision written down (the repo keeps its own
  decisions as ADRs in [`docs/adr/`](docs/adr/README.md)).
- **Exceptions** name the cases where the default would be wrong. Scrollbars
  stay hidden almost everywhere, for example, but a wide table and a log
  panel keep a visible scroll indicator, because there scrolling is hard to
  discover.

### App type before layout

Chapter 31 comes before any layout decision. An operator app, a landing page,
an editor, an analytics tool, a public page, and a media app do not share a
shape, and forcing one onto the others is how screens end up feeling wrong
while following every component rule. The checklist and the skill both ask
"which app type is this" first.

### How a screen gets built

```mermaid
flowchart TD
    A[New screen or redesign] --> B[Read DESIGN.md tokens and rules]
    B --> C{Which app type and device?}
    C -->|Operator, phone or tablet portrait| D[Bottom nav, list first, sheet]
    C -->|Operator, tablet landscape or desktop| E[Collapsible sidebar, table allowed, sticky header]
    C -->|Landing, editor, analytics, public| F[Layout for that app type, chapter 31]
    D --> G[Pick components by the decision rules]
    E --> G
    F --> G
    G --> H[Build with tokens, one accent, no duplicate labels]
    H --> I[Empty, loading, error, offline states]
    I --> J[Chapter 41 checklist, screenshots on phone and desktop]
    J -->|Finding| G
    J -->|Clean| K[Ship]
```

QA is judged by the pass criteria in chapter 24, not by counting rounds.
Ten rounds that still fail are not done. Three rounds that pass everything
are.

## Features

### Layout per device, honestly

- **Five device classes, five layouts.** Phone under 640px, tablet portrait
  treated as a big phone (bottom nav, sheets, no wide tables), tablet
  landscape as a compact desktop, laptop, and wide desktop with capped
  content width. Nothing is a shrunken desktop.
- **Tested past the breakpoints.** Phone landscape, 320px reflow, a tablet
  with a keyboard attached, 400% zoom, and the screen while the virtual
  keyboard is open and covering half of it.
- **Sticky header everywhere.** Title in one place, search shrunk to an icon,
  the main action visible, a divider that appears on scroll. Controls that
  matter stay pinned; the rest get out of the way.
- **No duplicate anything.** Title, label, number, button, search, filter,
  status: one function, one place. Chapter 41 audits a screen for duplicates
  before it ships, because duplicated labels were the single most common
  complaint in the apps this came from.
- **No empty holes.** Cards in a row share a height with a cap, long content
  scrolls inside its card, floating buttons never cover the last row.

### Decisions with numbers

- **Table, card list, or list** by screen width and by whether columns need
  comparing, with a ceiling of about 7 columns. On the phone, operator data
  is a title, meta, status list. Max two control rows above it, and the list
  is on the first screen.
- **Pagination thresholds.** Up to 50 rows load at once, 51 to 500 load in
  batches, past 500 use numbered pagination with a total. Search, sorting,
  and paging move to the server in stages between 500 and 5,000 rows, with a
  300ms search debounce.
- **An input decision tree.** Toggle only for on/off applied immediately.
  Radio for 2 to 5 visible choices, segmented for 2 to 4 short ones, select
  for 6 to 15, combo box past 15 with type-to-filter. Plus checkbox, chip,
  stepper, slider, date, upload, and camera rules.
- **Stat cards that do something.** "How many of this, how many of that",
  counted from the same data as the list under them, tap to filter. Two
  columns on the phone, numbers never shown twice.

### Behavior in the real world

This is the part most design systems skip, and the part users remember.

- **Edit conflicts.** Two employees open the same item. The second save does
  not silently win. The user sees a field-by-field comparison: the original
  value, the newest value, and theirs, with names and times, and picks.
- **Failed saves and double submits.** The form keeps your typing, the error
  says what happened in plain words, and a double tap cannot create two
  records. Undo is offered where undo is honest.
- **Import and export.** Preview before anything is written, duplicates
  decided by the user instead of guessed, partial success reported row by
  row with a downloadable error report, exports that respect the current
  filter.
- **Sessions and permissions.** Login, SSO, and MFA flows; a session that
  expires mid-form keeps the typing and asks for login again; screens a role
  cannot use are absent, not greyed-out traps; private data stays private in
  lists, exports, and shared links.
- **Devices as they are.** Virtual keyboard covering the save button, safe
  areas on notched phones, camera permission asked with a reason, QR scanning
  with a manual path when the camera fails, printers that fail without
  hanging the screen.
- **AI output stays a suggestion.** Sources shown, uncertainty stated,
  corrections win over the model, and there is always a manual way to finish
  the job.

### Accessibility and performance, measured

- **WCAG 2.2 AA** as the floor: full keyboard operation, focus trapped in
  sheets and dialogs and returned to the button that opened them, pagination
  that keeps focus on the active page button, reflow at 320px.
- **Contrast with receipts.** Body text at 4.5:1 or better, including
  dedicated status-text tokens, because the raw status colors measured 3.30:1,
  3.19:1, and 4.10:1 on white and that is not enough for text. The shipped
  tokens measure success 5.02:1, warning 5.02:1, info 5.93:1, danger 6.47:1.
  The focus ring has its own token at 3:1 or better, after the soft border
  color turned out to measure 1.42:1. A test recomputes all of it.
- **Never color alone.** A wrong field gets a red border, an icon, and a
  short message that says what is wrong. The check for this is a grayscale
  screenshot: if the error disappears in gray, it fails.
- **Core Web Vitals as targets.** LCP at most 2.5s, INP at most 200ms, CLS at
  most 0.1, at the 75th percentile, with rules for slow networks and cheap
  phones instead of only testing on a fast laptop.

### Language, brand, and the rest of the surface

- **Interface text people actually say.** Labels, buttons, errors, empty
  states, and toasts in everyday words. No decorative subtext, no eyebrow
  labels, no "(optional)". Meaning, facts, and numbers never change in the
  rewriting.
- **Motion with manners.** Shared element, spring, morph, stagger, layout,
  and exit animations that can be interrupted mid-flight, plus reduced
  motion. Scroll-linked shrinking must not glitch.
- **PWA done properly.** A splash screen whose background matches the app, so
  there is no white flash; maskable icons safe inside the center 80%; the
  install prompt inside the popup, never "open your browser menu"; honest
  offline behavior; an update notice that does not lose data.
- **Beyond the app.** Brand and logo, banners and covers, slides, and applied
  identity, so the product and everything around it speak one visual
  language.
- **Localization.** Time zones, currency formatting, number formats, units,
  long languages that stretch buttons, and RTL layout.

## The 41 chapters

| # | Chapter | # | Chapter |
|---|---------|---|---------|
| 1 | Core principles: not cramped, human language, one function one place | 22 | Accessibility |
| 2 | Devices defined, fit-to-screen | 23 | PWA: splash screen, icons, install, offline, updates |
| 3 | Color and theme | 24 | Process: samples, references, regressions, QA |
| 4 | Typography, text, and language | 25 | Human interface language |
| 5 | Spacing, shape, elevation | 26 | Tokens, themes, and technical styling |
| 6 | Navigation and sticky header | 27 | Brand and logo |
| 7 | Cards and stat cards | 28 | Banners, covers, social photos, and posters |
| 8 | List, card list, or table | 29 | Slides and presentations |
| 9 | Tables | 30 | Applied identity |
| 10 | Pagination and server-side thresholds | 31 | App types: same standard, no forced dashboard |
| 11 | Search, filters, sorting | 32 | Security UX: login, sessions, permissions, privacy |
| 12 | Forms | 33 | Data transactions: failure, conflicts, duplicates, undo |
| 13 | Input choices | 34 | Import and export |
| 14 | Buttons and actions | 35 | Real device interaction: keyboard, safe area, camera, printer |
| 15 | Chips, badges, avatars, progress | 36 | Measured performance (Core Web Vitals) |
| 16 | Tabs, accordion, collapse, floating layers | 37 | Page patterns |
| 17 | Charts, calendars, timelines | 38 | Localization: time zones, currency, RTL |
| 18 | Empty, loading, error, offline states | 39 | AI interaction: suggestions, sources, manual fallback |
| 19 | Scroll and collapse | 40 | Do and Don't |
| 20 | Motion | 41 | Final per-page checklist |
| 21 | Icons | | |

Important rules in these chapters carry a correct example, a wrong example,
and a concrete way to test them. That last part matters more than it sounds:
a rule nobody can check is a rule every agent interprets differently.

## Installation

TyDesign is a standard, not a library. There is nothing to build and no
package to add. Pick the option that matches how you work.

### Option 1: copy DESIGN.md into your project (recommended)

```bash
curl -O https://raw.githubusercontent.com/alfisyahry/tydesign-design-system-ui-ux-standard/main/DESIGN.md
```

Set the accent tokens in the frontmatter, keep everything else, and point
your team (or your agents) at the file. Update by copying the newer
`DESIGN.md` over it and reading the [CHANGELOG](CHANGELOG.md) for what
changed and why.

### Option 2: install it as an agent skill

Copy [`skills/tydesign/`](skills/tydesign/SKILL.md) into your agent's skills
folder, next to a copy of `DESIGN.md`. The skill makes the agent read the
standard before any UI work, name the app type before choosing a layout,
apply the thresholds, and check the result against the chapter 41 checklist.
This is where TyDesign pays off fastest. Give every agent on a project the
same standard and the screens stop drifting apart.

### Option 3: clone the repo and run the gallery and tests

```bash
git clone https://github.com/alfisyahry/tydesign-design-system-ui-ux-standard.git
cd tydesign-design-system-ui-ux-standard
open examples/index.html
node tests/run.mjs
```

Useful if you want to adapt the standard itself, regenerate the gallery
tokens after editing tokens, or see the checks run. Node and a Chrome binary
are the only requirements; set `CHROME_BIN` if Chrome is not on a usual path.

### Option 4: download a release

Releases are tagged `vX.Y.Z` on the
[releases page](https://github.com/alfisyahry/tydesign-design-system-ui-ux-standard/releases),
with notes saying what changed and which rules moved. The release archive is
the same tree as the repository at that tag. Nothing in it needs compiling.

## Configuration

There is one knob most products turn, and a few rules for turning the rest.

**Brand color.** The accent family in the frontmatter (`accent`,
`accent-hover`, `accent-active`, `accent-soft`, `accent-border`, `on-accent`)
is the only color change a product makes. Status colors are never decoration,
and the status-text tokens exist so status text stays readable on white and
on soft backgrounds. If your accent is light, check `on-accent` contrast
before shipping; the test suite shows how the numbers are computed.

**Dark theme.** Dark surface tokens ship in the frontmatter. The accent stays
one color in both themes, and the focus ring must hold 3:1 on dark surfaces
too (the shipped token measures 3.43:1 or better there).

**Overriding a default.** Write the decision down where your team keeps
decisions, with the chapter and threshold you are changing and why. This repo
uses ADRs for exactly that; see [`docs/adr/`](docs/adr/README.md). An override
nobody recorded is just drift with extra steps.

**Language.** The standard text is Indonesian. Interface-language rules in
chapter 25 are about plain words in whatever language the product speaks;
apply them in yours.

## Operations

Day to day, operating TyDesign means three commands and one habit.

```bash
node tools/tokens.mjs        # regenerate gallery tokens after editing DESIGN.md tokens
node tests/run.mjs           # 64 checks: tokens, contrast, responsive, keyboard, form, visual
node tools/screenshots.mjs   # regenerate assets/ from the gallery, then look at each one
```

The habit: look at the screenshots one by one before you ship. Automated
checks catch overflow and contrast. They do not catch a screen that feels
crowded, and "feels crowded" is the complaint this standard exists to kill.

### Troubleshooting

| Symptom | What is going on |
|---|---|
| Visual checks report skipped on Windows | Expected. Baselines are pinned to one environment (ubuntu-24.04, Chromium 160.0.8195.19, bundled font) because font rendering differs between operating systems. The diff is shown, CI gives the authoritative verdict on every push. |
| A visual check fails in CI | The gallery really changed. Look at the diff, decide whether the change is intended, and only then update baselines deliberately in the pinned environment with `node tests/run.mjs --update-baselines`. Never regenerate baselines to silence a failure. |
| Token sync check fails | Someone edited `examples/tokens.css` by hand, or changed tokens without regenerating. Edit `DESIGN.md`, run `node tools/tokens.mjs`. |
| Contrast check fails after a rebrand | Your accent or status text is under 4.5:1 on its background, or the focus ring is under 3:1. Darken the text token, not the decoration. |
| The gallery looks different on your machine | It should not: the font is bundled. Check that `examples/fonts/` came along with your copy. |

Baselines are never created or updated automatically, and CI never writes
them. A missing baseline fails the suite on purpose.

## Development

```bash
node tests/run.mjs
```

64 checks, no dependencies beyond Node and Chrome: token sync, text contrast
at 4.5:1 or better, focus-ring contrast at 3:1 or better, no horizontal
overflow at 320/390/768/1024/1440px, keyboard focus order, focus trapped in
sheet and dialog and returned to the opener on Esc, form messages with
connected labels, pagination and filtering with focus kept on the active page
button, stat-card numbers equal to their filtered totals, the phone showing a
list instead of a table, and visual regression for desktop and phone against
baselines with a 1.5% pixel tolerance.

CI runs the same suite on the pinned environment on every push, plus required
files and local link checks. Changing a rule means: edit `DESIGN.md`, bump the
version in the frontmatter, `CHANGELOG.md`, the README badge, and
`skills/tydesign/skill.yaml` together, record decision changes as a new ADR,
and keep the gallery honest. [`RELEASE.md`](RELEASE.md) has the release
checklist.

Contributions that sharpen a threshold, add a correct/wrong example pair, or
catch a rule the gallery does not demonstrate are the most useful kind. If a
rule and the gallery disagree, that is a bug in one of them; say which.

## Architecture

```
DESIGN.md                 the standard, single source of truth (41 chapters)
skills/tydesign/          agent skill that applies the standard
examples/index.html       interactive component gallery, no build step
examples/tokens.css       generated from DESIGN.md, do not edit
examples/fonts/           bundled pinned gallery font (OFL)
assets/                   logo and gallery screenshots used in this README
tools/tokens.mjs          token sync from DESIGN.md frontmatter
tools/screenshots.mjs     regenerate assets/ from the gallery
tests/run.mjs             automated standard tests (64 checks)
tests/baselines/          visual baselines and their pinned environment record
docs/ARCHITECTURE.md      how the standard is structured, with diagrams
docs/adr/                 decision records, one per decision change
NOTICE.md                 sources and attribution
CHANGELOG.md              version history
RELEASE.md                release steps and GitHub metadata
```

[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) explains how the chapters,
tokens, gallery, skill, and tests fit together, with diagrams.

## Security

TyDesign ships no server and stores no data, so its security surface is the
rules it gives your product. Chapter 32 covers the parts users touch: login,
SSO, and MFA flows that do not leak which part failed; sessions that expire
without destroying work; permission-shaped navigation, where a role simply
does not see what it cannot use; privacy in lists, exports, and shared links,
where a public link shows the minimum (a name and a year, not the record).
Chapter 33 adds the data side: no silent overwrites, no duplicate records
from double submits, undo only where it is honest.

If you find a rule here that would make a product less safe, open an issue.
That is a bug in the standard, and it outranks style feedback.

## About this project

TyDesign is part of **Tylix**, a family of tools rebuilt from researched open
source, with the gaps filled. This one is not a remake of a single tool. It
combines three sources into one standard, rewritten in our own words, and
where they conflicted, the product rules won. The merge is recorded in
[ADR 0004](docs/adr/0004-merge-ui-ux-pro-max-and-humanizer.md).

- Our own rules, mapped from real revision rounds on production apps:
  screens rejected as crowded, duplicate labels, missing sticky headers,
  phone layouts that ignored the phone. The behavior chapters came later,
  from auditing the standard against real use: edit conflicts, partial
  imports, expired sessions, virtual keyboards.
- [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
  by Next Level Builder (MIT): the core skill and its ui-styling, design,
  design-system, brand, banner-design, and slides bundles, adopted across the
  chapters and adjusted to these rules.
- [Humanizer](https://github.com/blader/humanizer) by Siqi Chen (MIT):
  plain-language rules applied to interface text in chapter 25.

Full attribution is in [NOTICE.md](NOTICE.md). No upstream text is copied
verbatim.

Honest limits, so you can decide with open eyes:

- This is a standard, not a component library. You implement it in your
  stack; the gallery shows the target behavior.
- The standard text is Indonesian. This README covers the full scope in
  English, and the thresholds and tokens are language-neutral.
- The numeric defaults come from daily operator-app work. A landing page or
  an analytics tool will override some of them, which the levels system
  expects and records.
- The visual-regression verdict is authoritative only in the pinned CI
  environment, for the reasons in [Operations](#operations).

## References and prior art

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/): the accessibility floor in
  chapter 22, including target size, focus appearance, and reflow.
- [Core Web Vitals](https://web.dev/articles/vitals): LCP, INP, and CLS
  targets in chapter 36, measured at the 75th percentile.
- [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
  and [Humanizer](https://github.com/blader/humanizer): adopted sources, see
  [NOTICE.md](NOTICE.md).
- [Noto Sans](https://github.com/google/fonts): the bundled gallery font,
  Latin subset, SIL Open Font License.

## License

MIT. Use it, copy it, adapt it to your products, including commercially.
Keep the copyright and attribution notices. See [LICENSE](LICENSE) and
[NOTICE.md](NOTICE.md).
