import { fileURLToPath, URL } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";
import { defineConfig, lazyPlugins } from "vite-plus";
import vueDevTools from "vite-plugin-vue-devtools";

/**
 * Feature-Sliced Design import rules, enforced by Oxlint (`vp lint` / `vp check`).
 *
 * Layers, from top to bottom: app → pages → widgets → features → entities → shared.
 * - A layer may import only from layers below it.
 * - Slices of the same layer must not import each other.
 * - Other slices are reached only through their public API (`index.ts`):
 *   `@/entities/counter` is allowed, `@/entities/counter/model/counter` is not.
 */
type RestrictedImportPattern = { regex: string; message: string };

const deepImportPatterns: RestrictedImportPattern[] = [
  {
    regex: "^@/(pages|widgets|features|entities)/[^/]+/.+",
    message: "Import the slice through its public API (index.ts), e.g. '@/entities/counter'.",
  },
  {
    regex: "^@/shared/[^/]+/.+",
    message: "Import a shared segment through its public API, e.g. '@/shared/ui'.",
  },
  {
    regex: "^@/app(/|$)",
    message: "The app layer is the top layer: nothing may import from it.",
  },
];

/** Builds the `no-restricted-imports` rule for a layer that must not import `forbidden` layers. */
function layerRule(
  forbidden: string[],
  reason: string,
): ["error", { patterns: RestrictedImportPattern[] }] {
  return [
    "error",
    {
      patterns: [
        ...deepImportPatterns,
        { regex: `^@/(${forbidden.join("|")})(/|$)`, message: reason },
      ],
    },
  ];
}

const sameLayer = "slices of the same layer must not import each other";
const upward = "a layer may import only from layers below it";

// https://vite.dev/config/
export default defineConfig({
  plugins: lazyPlugins(() => [vue(), vueJsx(), vueDevTools(), tailwindcss()]),
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },

  // Oxfmt (`vp fmt`)
  fmt: {
    printWidth: 100,
  },

  // Oxlint (`vp lint`)
  lint: {
    ignorePatterns: ["dist/**", "playwright-report/**", "test-results/**"],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
      "no-restricted-imports": ["error", { patterns: deepImportPatterns }],
    },
    overrides: [
      {
        files: ["src/pages/**"],
        rules: {
          "no-restricted-imports": layerRule(["pages"], `pages: ${sameLayer}`),
        },
      },
      {
        files: ["src/widgets/**"],
        rules: {
          "no-restricted-imports": layerRule(
            ["pages", "widgets"],
            `widgets: ${upward}; ${sameLayer}`,
          ),
        },
      },
      {
        files: ["src/features/**"],
        rules: {
          "no-restricted-imports": layerRule(
            ["pages", "widgets", "features"],
            `features: ${upward}; ${sameLayer}`,
          ),
        },
      },
      {
        files: ["src/entities/**"],
        rules: {
          "no-restricted-imports": layerRule(
            ["pages", "widgets", "features", "entities"],
            `entities: ${upward}; ${sameLayer}`,
          ),
        },
      },
      {
        files: ["src/shared/**"],
        rules: {
          "no-restricted-imports": layerRule(
            ["pages", "widgets", "features", "entities"],
            `shared: ${upward}`,
          ),
        },
      },
    ],
    options: { typeAware: true, typeCheck: true },
  },

  // Vitest (`vp test`). Unit tests live next to the code inside each slice;
  // Playwright E2E tests live in e2e/ and are run separately (`pnpm test:e2e`).
  test: {
    include: ["src/**/*.test.ts"],
  },
});
