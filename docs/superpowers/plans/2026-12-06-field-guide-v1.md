# Field Guide v1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a six-page local English reference and quote tool for first-time US commercial-cleaning operators, focused on Texas.

**Architecture:** Keep work in `sites/jani-scout`. Use six server-rendered TanStack file routes, a shared editorial shell and route metadata, and a pure TypeScript estimator imported by both guides and the calculator. Keep legal/auth/billing backends intact but remove sales/auth UI from the guide shell.

**Tech Stack:** TanStack Start, React 19, site-local CSS, Node 24 native tests, pnpm 10, ego-browser.

**Spec:** `sites/jani-scout/DESIGN.md` (approved direction A).

## Global Constraints

- No consumer directory, signup prompts, paid offers, third-party scripts, market price range, or deployment.
- Use only checked official requirements, scoped procurement evidence, dated wages, and clearly labelled hypothetical cost inputs.
- Use one canonical per guide; retain the configured placeholder host until the real domain is provided. No indexing claims.

## Review Focus

- Margin is not markup: $90 loaded cost at 25% margin produces $120, not $112.50.
- A weekly schedule uses 52 weeks per year, not four weeks per month: three visits weekly means 13 per average month.
- Empty, zero, negative or nonfinite required inputs never yield a quote; zero-cost optional lines remain valid.
- Each direct route must return a single server-rendered H1 and match its sitemap/canonical path.
- Historical prices must retain the award-ceiling distinction, and unfinished legal/launch placeholders must remain disclosed.

## Tasks

1. **Quote arithmetic** (`src/site/quote.ts`, `test/quote.test.ts`). Write failing native tests for the sample, a fractional weekly schedule, blank numeric input, invalid area/frequency/margin, and zero optional and total costs. Implement and export `calculateQuote(input: QuoteInput): Quote | null` and `EXAMPLE_QUOTE`. Run `node --test test/quote.test.ts`. The fixture is 8,000 sq ft, three hours, $18/hour, 25% burden, $10 supplies, $12.50 overhead, 25% margin, three visits per week.
2. **Pages and discovery** (`src/routes`, `src/site/editorial.tsx`, `src/site/guide-meta.ts`, `test/routes.test.mjs`). Write a failing live HTTP test for the six status/H1/canonical/sitemap baseline. Build home, contracts, pricing, rates, Texas and calculator routes, guide shell, source callouts, quote CSV/checklists, title/description and sitemap. Open each server-rendered route and verify discovery.
3. **Visual and functional acceptance** (`src/site/styles.css`, site README). Style direction A and test in ego-browser at 1440/390, including route switching, sample/reset, blank submission and mobile layout. Run site tests, typecheck, build and launch checks. Report the placeholder-host and legal/contact gates without deploying. No commit unless requested.
