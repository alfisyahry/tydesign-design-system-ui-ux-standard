# ADR 0008 — Pin the whole visual environment, including the OS

- Date: 2026-12-26
- Status: Accepted; extends ADR 0007

## Context

ADR 0007 pinned the Chromium version and bundled the gallery font.
The v3.2.1 suite was then run on Windows: the visual checks still
differed (desktop 1.81%, phone 7.78%, tolerance 1.5%). Same browser
version and same font file were not enough, because font rasterization
and rendering differ between operating systems. CI also ran on
`ubuntu-latest`, so the CI OS itself could drift away from the OS the
baselines were made on without anyone deciding it.

The same audit found two keyboard problems: the focus ring used the
soft accent border at 1.42:1 contrast on white, too pale to see, and
changing pagination page dropped keyboard focus when the buttons
re-rendered.

## Decision

The pinned visual environment is the whole stack: OS `ubuntu-24.04`
(`PINNED_OS` in `tests/run.mjs`, exact runner in CI, never
`ubuntu-latest`), Chromium 160.0.8195.19 (`PINNED_CHROMIUM`), and the
bundled gallery font. Baselines are made in that same environment and
recorded in `tests/baselines/ENVIRONMENT.md`. The visual verdict is
only authoritative there; on any other OS or browser the checks report
as skipped with the diff shown. `--update-baselines` is refused
outside the pinned environment, and CI never writes baselines.

The focus ring gets its own token, `focus-ring`, at least 3:1 against
every background it can sit on, proven by a contrast test. Pagination
keeps keyboard focus on the active page button after moving, proven
by a keyboard test.

## Reasons

A baseline is a picture of one renderer on one OS. Pinning only the
browser left the largest remaining variable, the OS, unpinned in both
CI and the baseline record, which produced false failures on Windows
and could produce a silent drift in CI. One named environment makes
the verdict mean something and turns every other machine into an
explicit skip with the diff visible.

## Consequences

Upgrading the runner OS or Chromium is a deliberate change: bump
`PINNED_OS`/`PINNED_CHROMIUM`, the CI runner and install step, and
`tests/baselines/ENVIRONMENT.md` together, view the screenshots, and
regenerate baselines manually in the new environment. On Windows the
functional checks still run; only the visual verdict is reserved for
the pinned environment, which CI provides on every push.

## Alternatives

- Per-OS baselines: rejected, more baselines to maintain and no
  single truth, same as ADR 0007.
- Widen the tolerance until Windows passes: rejected, it would hide
  real regressions in the pinned environment.
- Auto-update baselines in CI: rejected explicitly; a failing visual
  check must be looked at by a person, not absorbed.
