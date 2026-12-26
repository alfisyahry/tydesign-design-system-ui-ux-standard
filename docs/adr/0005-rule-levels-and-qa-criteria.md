# ADR 0005 — Rule levels, app types, and QA by criteria

- Date: 2026-12-26
- Status: Accepted

## Context

A full read-through audit of DESIGN.md v3.0.0 found the component, layout,
motion, and language rules mature, but real-world behavior thin:
accessibility, security UX, data transactions, import/export, device
interaction, measured performance, page patterns, localization, and AI
interaction. Five old rules also conflicted with reality: color-only
validation, status colors below 4.5:1 for normal text, absolutely hidden
scrollbars, breakpoints as the only device test, and a fixed ten QA rounds.
Applied by many agents, an unmarked rule set also risks forcing a dashboard
layout onto landing pages, editors, and analytics tools.

## Decision

TyDesign v3.1.0 marks important rules as mandatory, default, or exception,
distinguishes app types before layout, and gives important rules right/wrong
examples plus a way to test them. New chapters 31-39 cover app types,
security UX, data transactions and edit conflicts, import/export, real
device interaction, measured performance (Core Web Vitals at p75), page
patterns, localization, and AI interaction. The five old rules are corrected
in place. QA passes by explicit criteria, not by a fixed number of rounds:
fewer rounds when criteria pass early, more when they do not.

## Reasons

Consistency across many agents comes from knowing which rules may bend and
how to test the ones that may not. Behavior under real conditions (expired
sessions, conflicting edits, denied camera permission, slow networks) is
where users actually lose work, so it belongs in the standard, not in each
project's folklore.

## Consequences

DESIGN.md grows from 32 to 41 chapters. Status text uses new status-text
tokens that pass 4.5:1. Scroll indicators become visible where scrolling is
hard to discover. QA effort follows findings instead of a round count.
Products that recorded decisions under the old rules keep them until they
choose to migrate; mandatory rules apply to new work immediately.

## Alternatives

- Keep v3.0.0 and add a separate behavior document: rejected, two sources
  drift and agents read one.
- Mark every rule mandatory: rejected, it forces dashboard shapes onto
  non-dashboard apps and invites quiet violations.
- Keep ten QA rounds and add criteria on top: rejected, the count would
  still stop work that is not done and pad work that is.
