# ADR 0003: DESIGN.md plus skill, one source of truth

- Date: 2026-12-26
- Status: accepted

## Context

The standard is used two ways: humans and tools read DESIGN.md in a project, and AI agents need a skill that forces reading it before UI work. Two full copies would drift apart within one edit.

## Decision

DESIGN.md holds the complete standard. skills/tydesign/SKILL.md is a thin pointer: when to read DESIGN.md, the core rules that must not break, and a short checklist. The gallery demonstrates components but states no rules.

## Reasons

One source means one edit updates every consumer. The skill stays short enough to load on every UI task.

## Consequences

Releases version DESIGN.md and the skill together. Anyone copying only the skill must keep the path to DESIGN.md valid, which the README states.

## Alternatives considered

Skill containing the full standard (rejected: duplication and drift); DESIGN.md alone with no skill (rejected: agents would not reliably load it before building).
