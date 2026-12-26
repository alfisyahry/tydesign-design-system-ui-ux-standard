# ADR 0007 — Pinned Chromium and bundled font for visual regression

- Date: 2026-12-26
- Status: Accepted

## Context

The v3.2.0 suite was run on Windows with an isolated Edge: 43 of 45
checks passed and both visual regression checks failed (desktop 2.27%,
phone 5.68%, tolerance 1.5%). Nothing in the gallery had changed; the
baselines were made on a different renderer with a different font
stack. CI installed `chrome-headless-shell@stable`, so the CI browser
could also drift away from the baseline browser at any time. The same
audit found three real gallery bugs the tests had missed: stat-card
numbers typed by hand that disagreed with the list, sheet focus
escaping on Tab and not returning to the opener after Esc, and the
phone layout showing a table with hidden columns instead of the
standard title-meta-status list.

## Decision

Visual regression is pinned. The authoritative browser is Chromium
160.0.8195.19, recorded as `PINNED_CHROMIUM` in `tests/run.mjs` and
installed exactly in CI. The gallery renders with a bundled font
(`examples/fonts/`, a Latin subset of Noto Sans under the SIL Open
Font License) and inline SVG icons, so rendering does not depend on
fonts or symbol glyphs installed on the machine.

On any other browser the visual checks report as skipped with the
pixel diff shown; they never pass silently and never fail a run for a
renderer difference. Baselines are never auto-created or auto-updated,
CI never writes them, a missing baseline fails the suite, and
`node tests/run.mjs --update-baselines` is refused unless the browser
is the pinned Chromium. Updating baselines is a deliberate manual act
after viewing the screenshots one by one.

The three gallery bugs are fixed and covered by new tests: stat cards
counted from the same rows as the list, focus trapped in sheet and
dialog with focus returned to the opener, and a real phone list with
no table at phone width. The suite grows from 45 to 55 checks.

## Reasons

A visual baseline is only meaningful for the renderer and fonts that
produced it. Pinning both makes the check stable across machines and
turns a cross-browser diff into an explicit skip instead of a false
failure or, worse, a silently rewritten baseline that hides a real
regression. Bundling a subset font costs about 34 KB and removes the
largest source of drift.

## Consequences

Upgrading the pinned Chromium is a deliberate change: bump
`PINNED_CHROMIUM` and the CI install together, view the screenshots,
and regenerate baselines manually. Running the suite on Edge or any
other browser still verifies every functional check; only the visual
verdict is reserved for the pinned browser, and the README documents
how to install it on Windows.

## Alternatives

- Widen the tolerance until Edge passes: rejected, it would also hide
  real layout regressions on the pinned browser.
- Per-browser baselines: rejected, more baselines to maintain and no
  single truth.
- Auto-update baselines in CI: rejected explicitly; a failing visual
  check must be looked at by a person, not absorbed.
