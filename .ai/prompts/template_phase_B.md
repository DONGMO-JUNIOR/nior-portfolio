READ THE GUIDELINES FROM FILE @file:guidelines.md

PHASE B — VIEW IMPLEMENTATION AGAINST THE TEST CONTRACT
Feature: [feature-name]

MISSION
Phase A is complete: the contract (types, routes, pure helpers, i18n keys) and
the test matrix exist. The component and page specs under src/**/__tests__/ are
RED. They are the specification. Your job: implement the view layer and make
them green.

INPUTS
- Design: Figma URL or Stitch reference (for visual fidelity only: layout,
  spacing, typography, `@theme` tokens).
- The failing specs. Read them all before writing any component.

HARD RULES
1. The specs are the specification. You MUST NOT edit, weaken, reorder, or
   delete any assertion to make a test pass. If a spec contradicts the
   design, STOP and report the conflict — the developer decides which changes.
2. Respect the SFC template size constraints (§11 of guidelines.md).
3. Use `@theme` tokens from src/styles/main.css and primitives from
   src/shared/components/ui/. No inline style= for design tokens.

DELIVERABLES
- Pages and components under src/app/pages/[feature]/ (or src/shared/components/
  if reused across ≥ 2 pages).
- Every state the specs demand: default, loading, empty, error, validation, success.
- Accessibility per §6.4: semantic HTML, labels, roles, keyboard, focus states.

EXIT GATE — verify before replying
- npm run test:unit: ALL specs green
- npm run type-check passes
- npm run lint passes
- npm run format:check passes
- Reply with: files implemented and any design-vs-spec conflict flagged.
