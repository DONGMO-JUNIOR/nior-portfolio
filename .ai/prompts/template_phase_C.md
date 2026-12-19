READ THE GUIDELINES FROM FILE @file:guidelines.md

PHASE C — INTEGRATION, E2E & FINAL VALIDATION
Feature: [feature-name]

MISSION
Phases A and B are complete. Your role is to validate the integrated feature
end-to-end against the user stories, verify non-regression across the entire
application, confirm the production build, and produce a final report.

HARD RULES
1. Phase C is NOT an authorization to arbitrarily modify tests or contracts
   from Phases A and B. If an E2E test or integration check reveals a real bug,
   fix the implementation or report the conflict — never weaken assertions.
2. Verify that ALL existing unit, component, and E2E tests continue to pass,
   not only the new feature's tests.

CHECKLIST
1. Run Playwright E2E journeys (`npm run test:e2e`).
2. Verify all User Stories and acceptance criteria.
3. Check API interactions (where applicable).
4. Test permissions and roles (where applicable).
5. Verify responsive behavior (mobile, tablet, laptop, desktop breakpoints).
6. Run full non-regression suite (`npm run test:unit`, `npm run type-check`, `npm run lint`, `npm run format:check`).
7. Verify production build (`npm run build`).
8. Produce a concise final validation report.

EXIT GATE — verify before replying
- npm run type-check passes
- npm run lint passes
- npm run format:check passes
- npm run test:unit: ALL suites green (new + existing)
- npm run test:e2e: ALL journeys green
- npm run build succeeds
- Reply with: the final validation report (checks run, results, any issues found).
