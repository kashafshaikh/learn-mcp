import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "learn-mcp-step-02",
    compatibilityDate: "2026-12-27",
    entrypoint: "src/index.ts",
    env: {
      NOTES: bindings.kv({ id: "81e07b6c53584f4a96473e767af01a77" }),
    },
  },
});