import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "httpbin-hono",
		compatibilityDate: "2026-11-13",
		entrypoint: "src/index.ts",
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
