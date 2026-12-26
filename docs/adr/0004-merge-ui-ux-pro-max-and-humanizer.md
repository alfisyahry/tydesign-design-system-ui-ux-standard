# ADR 0004: Merge UI/UX Pro Max and Humanizer into our rules

- Date: 2026-12-26
- Status: accepted

## Context

TyDesign started as our own product rules in one DESIGN.md. Two installed
skills covered ground our rules only touched: UI/UX Pro Max (core plus the
ui-styling, design, design-system, brand, banner-design, and slides bundles)
for accessibility depth, forms, motion, charts, token architecture, brand,
banner, slides, and applied identity; and Humanizer for plain human language.
Keeping three separate authorities meant every screen had to reconcile them
by hand, and the reconciliation was lost each time.

## Decision

Adopt all of UI/UX Pro Max and the interface-relevant part of Humanizer into
TyDesign, rewritten in our own words and adjusted to our rules. Our rules win
every conflict: not cramped, no decorative subtext, one function one place,
sticky header, no duplicate labels, hidden scrollbars, collapse, per-device
layout, pagination and server-side thresholds, input decision tree, and PWA
splash screen stay as decided. DESIGN.md grows from 26 to 32 chapters: human
interface language, tokens/themes/technical styling, brand and logo, banners
and posters, slides, and applied identity are new; accessibility, forms,
motion, charts, navigation, and performance outcomes are deepened in place.
Attribution and MIT notices live in NOTICE.md.

## Reasons

One standard that is complete beats three partial ones that must be merged
mentally on every screen. The adopted material fills real gaps (WCAG 2.2
details, forgiving forms, chart honesty, token layers, brand and media
rules, human error and empty-state text) without weakening the rules that
came from our own product corrections.

## Consequences

- The skill is one combined skill: DESIGN.md as source, SKILL.md pointing to
  it with core rules and checklist, including interface language.
- Catalogs that are exploration material, not rules, stay out: style, palette,
  and font catalogs, per-stack implementation guides, landing-page structure,
  AI image prompt engineering, and vendor scripts. They remain available in
  the upstream skills when a job explicitly needs them.
- Conflicts are resolved once, in writing: helper text only when the label is
  unclear, validator color plus a short error message only when wrong, one
  feedback mechanism per event, confirmation only when undo is impossible,
  dark mode designed with semantic tokens when a product has one.
- Upstream updates are reviewed against this ADR before adoption; adoption is
  a decision, not an automatic copy.

## Alternatives considered

- Keep three skills and reconcile per task (rejected: the merge work repeats
  and drifts).
- Copy upstream text into DESIGN.md (rejected: verbatim text carries upstream
  conflicts and voice; rewriting keeps one language and one authority).
- Adopt only the core UI/UX Pro Max skill, skip the bundles (rejected: brand,
  banner, slides, token, and identity rules are exactly the completeness the
  standard was missing).
