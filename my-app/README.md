# my-app

Vue 3 + TypeScript project on [Vite+](https://viteplus.dev) (`vp`), styled with Tailwind CSS v4 and
organised with [Feature-Sliced Design](https://feature-sliced.design).

## Requirements

- Node `^22.18.0 || >=24.12.0`
- pnpm 10
- the Vite+ global CLI (`vp`). Without it, use `pnpm exec vp …` or the `pnpm` scripts below.

## Commands

| Command           | What it does                                                         |
| ----------------- | -------------------------------------------------------------------- |
| `pnpm install`    | install dependencies                                                 |
| `pnpm dev`        | dev server (`vp dev`), http://localhost:5173                         |
| `pnpm build`      | production build into `dist/` (`vp build`)                           |
| `pnpm preview`    | serve the production build (`vp preview`)                            |
| `pnpm check`      | format + lint + type-aware lint (`vp check`; `vp check --fix` fixes) |
| `pnpm type-check` | full type check of `.vue` files with `vue-tsc`                       |
| `pnpm test`       | unit tests with Vitest (`vp test`; `vp test watch` for watch mode)   |
| `pnpm test:e2e`   | Playwright E2E tests (run `pnpm exec playwright install` once first) |

Lint (Oxlint), format (Oxfmt) and test (Vitest) settings all live in `vite.config.ts`.

## Structure (FSD)

```
src/
├── app/        providers (router, pinia), global styles, App.vue, main.ts
├── pages/      home, about
├── widgets/    header
├── features/   counter-increment
├── entities/   counter (Pinia store)
└── shared/     ui (BaseButton)
```

- A layer imports only from layers below it: app → pages → widgets → features → entities → shared.
- Slices of one layer do not import each other.
- A slice is imported only through its `index.ts` (`@/entities/counter`, not `@/entities/counter/model/counter`).

These rules are enforced by `no-restricted-imports` in the `lint` block of `vite.config.ts`, so
`vp check` fails on a violation.

Design tokens (colors, fonts, radii) are defined with `@theme` in `src/app/styles/global.css`
and used as Tailwind classes such as `bg-primary` or `text-muted`.
