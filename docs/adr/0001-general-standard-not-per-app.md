# ADR 0001: A general standard, not per-app features

- Date: 2026-12-26
- Status: accepted

## Context

Design rules kept being relearned per product: the same corrections (cramped screens, duplicate labels, visible scrollbars, no collapse, shrunk-desktop phones) returned in every app, while each app's own features and brand colors differed. A standard copied from one app would carry that app's features into the next one.

## Decision

TyDesign states only general rules that hold for any app, with thresholds and examples from generic situations. No product names, product features, or brand colors appear in the standard.

## Reasons

General rules transfer between products and stay true when products change. Thresholds (pagination, server-side, input counts) are what make the standard decidable instead of a matter of taste.

## Consequences

Every new app starts from the same layout, component, and QA decisions. Product-specific choices are recorded in that product, not here, and may override a default only with a recorded decision.

## Alternatives considered

Per-app design docs (rejected: corrections do not transfer); a component library instead of a standard (rejected for now: it would lock the rules to one framework).
