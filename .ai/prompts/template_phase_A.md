READ THE GUIDELINES FROM FILE @file:guidelines.md

PHASE A — CONTRACT + FAILING TEST MATRIX
Feature: [feature-name]

MISSION
Produce the full testable contract for this feature and the complete test
matrix. You are NOT implementing the view in this phase. A later session
will implement the view against the tests you write here.

INPUTS
1. Requirements & acceptance criteria:
   [PASTE REQUIREMENTS + ACCEPTANCE CRITERIA]
2. Design:
   [Figma URL or Stitch reference — do NOT call Stitch MCP unless explicitly requested.]

DELIVERABLES
1. Design distillation — in your reply, not a file:
   - component inventory (pages + components) and their routes
   - the COMPLETE state matrix: default, loading, empty, error, validation, success
   - accessibility vocabulary: role + accessible name of every interactive element
2. The contract files:
   - types / interfaces and data models under src/app/pages/[feature]/ or src/shared/types/
   - route entry registered in src/app/router/index.ts with unique route name
   - i18n keys (when i18n is enabled) with parity across all supported locales
   - pure helpers / validators with explicit return types
3. The test matrix:
   - unit (GREEN now): pure helpers / validators
   - component (RED now, on purpose): one spec per component/page covering
     the ENTIRE state matrix from deliverable 1, querying by role/label/text
   - e2e (written under tests/e2e/): critical user journey

EXIT GATE — verify before replying
- npm run type-check passes
- npm run lint passes
- npm run test:unit: unit specs GREEN; component specs RED on assertions — never on imports or type errors
- Reply with: the distillation, the file list, the test matrix as a table, and any open questions.
