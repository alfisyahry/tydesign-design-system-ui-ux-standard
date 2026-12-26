# Visual baseline environment

Baselines in this folder are only authoritative in one pinned
environment, the same one CI runs:

- OS: Ubuntu 24.04 (`ubuntu-24.04` GitHub runner, `PINNED_OS` in
  `tests/run.mjs`)
- Browser: Chromium 160.0.8195.19 (`PINNED_CHROMIUM`), installed in CI
  as `chrome-headless-shell@160.0.8195.19`
- Font: bundled `examples/fonts/` (Latin subset of Noto Sans, OFL)

On any other OS or browser, for example Windows with Edge, the visual
checks report as skipped with the pixel diff shown. That diff is
expected: font rasterization differs between operating systems even
with the same Chromium version and the same font file.

Baselines are never auto-created or auto-updated, and CI never writes
them. To update deliberately, run in the pinned environment above,
after viewing the screenshots one by one:

```bash
node tests/run.mjs --update-baselines
```

The command is refused outside the pinned environment. When the pinned
OS or Chromium changes, update `PINNED_OS`/`PINNED_CHROMIUM`, the CI
runner and install step, and this file together, then regenerate the
baselines manually and record the change in an ADR.
