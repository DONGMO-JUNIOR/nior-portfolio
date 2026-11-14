# NIOR Vue Starter

Starter frontend léger basé sur Vue 3, TypeScript, Vite, Tailwind CSS 4 et Reka UI.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Développement avec rechargement à chaud

```sh
npm run dev
```

### Vérification et build de production

```sh
npm run build
```

### Qualité du code

```sh
npm run lint
npm run format:check
```

### Tests

```sh
npm run test:unit
npm run test:coverage
npm run test:e2e
```
