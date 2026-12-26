# ADR 0006 — Interactive gallery and automated standard tests

- Date: 2026-12-26
- Status: Accepted

## Context

v3.1.0 was complete as a document, but its example gallery was still a
static mockup: it hid every scrollbar despite the new exception, its
form example showed a red border without an error message, and it had
no viewport meta, media queries, or real inputs. CI only checked that
files exist and markdown links resolve. Agents could read the rules and
still produce different results.

## Decision

The gallery in `examples/index.html` is a real interactive demo:
responsive per device, real form inputs with icon-plus-message
validation, working input choices, clickable table pagination and stat
filters, sticky header, collapse, sheet, dialog, toast, screen states,
and splash. The scrollbar exception is applied: wide tables and the
log panel show a visible thin indicator.

Gallery tokens are generated from the `DESIGN.md` frontmatter by
`tools/tokens.mjs` into `examples/tokens.css`. One source; the test
suite fails when the gallery drifts from the tokens.

Automated tests (`node tests/run.mjs`, no dependencies beyond Node and
a Chrome binary) verify token sync, text contrast at 4.5:1 or better,
no horizontal overflow at 320/390/768/1024/1440px, keyboard focus and
Esc closing layers, form error messages and connected labels,
pagination and filtering behavior, and visual regression for desktop
and phone against baselines with a 1.5% pixel tolerance. CI runs the
same suite.

The final checklist and skill scope the phone first-screen list and
desktop sidebar rules to operator apps, per chapter 31 app types.

## Reasons

A standard agents must apply consistently needs a working reference and
measurable checks, not only prose. Generating tokens from the document
removes a whole class of drift. Dependency-free tests keep CI free and
runnable anywhere Node and Chrome exist.

## Consequences

Changing tokens requires regenerating `examples/tokens.css`. Changing
the gallery requires viewing screenshots and updating visual baselines
deliberately (`node tests/run.mjs --update-baselines`). CI installs a
headless Chrome shell; visual baselines may need regeneration if the
CI font stack differs, which the 1.5% tolerance is meant to absorb.

## Alternatives

- Playwright or Puppeteer as a dependency: heavier install, same
  checks; the minimal CDP client covers what the tests need.
- Screenshot-only gallery: rejected, it was the v3.1 problem.
- Hand-maintained CSS variables in the gallery: rejected, drift is
  exactly what token sync prevents.
