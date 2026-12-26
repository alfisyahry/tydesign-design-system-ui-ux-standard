# ADR 0002: One replaceable accent token per product

- Date: 2026-12-26
- Status: accepted

## Context

Products under one roof deliberately use different brand colors, yet screens must stay recognizably the same system: light neutrals, one accent, status colors only for status. Hard-coding one product's color into the rules would break the next product.

## Decision

Color is a token family in the DESIGN.md frontmatter: `accent` with hover, active, soft, and border derivatives, on fixed light neutrals. A product replaces the accent family; structure, spacing, and rules do not change. Green stays success, red stays danger, never decoration.

## Reasons

One accent keeps hierarchy obvious and prevents rainbow interfaces. Tokens make the swap mechanical for humans, tools, and agents.

## Consequences

A new product recolors by editing five token values. Screenshots across products differ in accent only, so QA comparisons stay meaningful.

## Alternatives considered

A fixed palette for all products (rejected: brands differ on purpose); free color per screen (rejected: that is how interfaces drift and get cramped with competing highlights).
