# TyDesign architecture

TyDesign is documentation with one source of truth. This file explains how
the standard is structured, how a component decision flows, and how quality
is checked. The rules themselves live in [`../DESIGN.md`](../DESIGN.md).

## Structure of the standard

```mermaid
flowchart TD
    T[Frontmatter tokens<br/>color, type, spacing, radius, shadow, breakpoints, motion]
    T --> P[Principles and devices<br/>chapters 1-2]
    P --> F[Foundations<br/>color, type, spacing: chapters 3-5]
    F --> C[Components<br/>navigation to states: chapters 6-18]
    C --> B[Behavior<br/>scroll, motion, icons, accessibility: chapters 19-22]
    B --> W[PWA and process<br/>chapters 23-24]
    W --> L[Language, tokens, brand, media<br/>chapters 25-30]
    L --> R[Real-world behavior<br/>app types, security, transactions, import/export,<br/>devices, performance, patterns, localization, AI: chapters 31-39]
    R --> Q[Do/don't, checklist<br/>chapters 40-41]
    S[skills/tydesign/SKILL.md] -.->|points to| T
    E[examples/index.html] -.->|demonstrates| C
```

Tokens sit in the `DESIGN.md` frontmatter so tools and agents can read them
without parsing prose. Chapters then state the rules that use those tokens,
from principles down to a per-page checklist. The skill and the gallery never
restate rules; they point at or demonstrate the same source.

## Component decision flow

The standard's value is thresholds, not taste. Example: choosing how a data
set is presented.

```mermaid
flowchart TD
    A[Data to present] --> B{Compare columns<br/>on a wide screen?}
    B -->|Yes, up to ~7 columns| C[Table, sticky header row]
    B -->|No, or phone| D[List rows: title + meta + status]
    C --> E{How many rows?}
    D --> E
    E -->|Up to 50| F[Show all]
    E -->|51-500| G[Load in steps of 20-30]
    E -->|Over 500| H[Numbered pagination with total, 25 desktop / 20 phone]
    H --> I{Rows in the thousands?}
    I -->|500-5000| J[Server pagination and search]
    I -->|Over 5000| K[Everything server-side, search debounce 300ms]
    I -->|Under 500| L[Client-side is fine]
```

The same pattern applies to inputs (chapter 13): count the choices, check
whether they must all be visible, whether the change applies immediately,
and whether one or many can be picked; the answer names the control.

## QA flow

```mermaid
flowchart LR
    A[Build screen] --> B[Screenshot desktop and phone]
    B --> C[View each screenshot one by one]
    C --> D[Chapter 41 checklist + duplicate audit]
    D -->|Finding| E[Fix]
    E --> B
    D -->|Clean| F[Ship, note unproven limits]
```

Chapter 24 fixes the check sizes (320/360/390/430/768/1024/1440, zoom
80-125% and 400%, virtual keyboard open) and QA passes by criteria, not
by a fixed number of rounds: rounds repeat until every criterion passes,
and stop as soon as they do. Important rules carry a level (mandatory,
default, exception), right/wrong examples, and a test, so many agents
apply the standard the same way.
