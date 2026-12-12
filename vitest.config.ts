import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const src = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  resolve: {
    alias: [
      { find: /^@astro\/engine-core$/, replacement: src("./packages/engine-core/src/index.ts") },
      { find: /^@astro\/engine-world$/, replacement: src("./packages/engine-world/src/index.ts") },
      { find: /^@astro\/engine-render$/, replacement: src("./packages/engine-render/src/index.ts") },
      { find: /^@astro\/engine-assets$/, replacement: src("./packages/engine-assets/src/index.ts") },
      { find: /^@astro\/engine-ui$/, replacement: src("./packages/engine-ui/src/index.ts") },
      { find: /^@astro\/game-astro$/, replacement: src("./games/astro/src/index.ts") },
    ],
  },
  test: {
    environment: "node",
    include: ["packages/*/src/**/*.test.ts", "games/*/src/**/*.test.ts", "apps/*/src/**/*.test.ts"],
  },
});
