import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const src = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  base: "./",
  resolve: {
    alias: [
      { find: /^@astro\/engine-core$/, replacement: src("../../packages/engine-core/src/index.ts") },
      { find: /^@astro\/engine-world$/, replacement: src("../../packages/engine-world/src/index.ts") },
      { find: /^@astro\/engine-render$/, replacement: src("../../packages/engine-render/src/index.ts") },
      { find: /^@astro\/engine-assets$/, replacement: src("../../packages/engine-assets/src/index.ts") },
      { find: /^@astro\/engine-ui$/, replacement: src("../../packages/engine-ui/src/index.ts") },
      { find: /^@astro\/game-astro$/, replacement: src("../../games/astro/src/index.ts") },
    ],
  },
  server: { host: true, port: 5173 },
  build: { target: "es2022", sourcemap: true },
});
