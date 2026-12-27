import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "learn-mcp-step-02",
		compatibilityDate: "2026-12-27",
		entrypoint: "src/index.ts",
	},
});
