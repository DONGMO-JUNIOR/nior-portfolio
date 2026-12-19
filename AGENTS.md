# AI Agent Entrypoint — `portfolio`

Read [.ai/guidelines.md](.ai/guidelines.md) before making changes to this repository.

## Project Stack

- **Framework:** Vue 3 (`<script setup lang="ts">`) + TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with `@theme` tokens in `src/styles/main.css`
- **Primitives:** Reka UI (`reka-ui`) + custom UI primitives in `src/shared/components/ui/`
- **Routing:** `vue-router` 4 in `src/app/router/index.ts`
- **Testing:** Vitest (`@vue/test-utils` + `jsdom`) for unit/component tests, Playwright for E2E (`tests/e2e/`)

## Commands

- `npm run dev` — start Vite dev server
- `npm run build` — run `type-check` and production Vite build
- `npm run type-check` — run `vue-tsc --noEmit --project tsconfig.app.json`
- `npm run lint` — run ESLint (`eslint .`)
- `npm run format:check` / `npm run format` — check or format with Prettier
- `npm run test:unit` — run Vitest unit and component tests
- `npm run test:e2e` — run Playwright E2E tests

## Review Checklist

- [ ] `npm run type-check` passes
- [ ] `npm run lint` passes
- [ ] `npm run test:unit` passes
- [ ] `npm run build` succeeds
- [ ] SFC `<template>` blocks respect §11 size/nesting limits in `.ai/guidelines.md`
