import { cloudflare } from "@cloudflare/vite-plugin";
import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vite-plus";

export default defineConfig({
	plugins: [
		cloudflare(),
		cloudflareTest({
			config: true,
			// cloudflare.config.ts does not own the assets directory, so the
			// test pool needs it to provide the ASSETS binding.
			miniflare: { assets: { directory: "./public", binding: "ASSETS" } },
		}),
	],
	fmt: {
		useTabs: true,
		printWidth: 80,
		ignorePatterns: ["public/**", ".cloudflare/**"],
		sortImports: {
			customGroups: [{ groupName: "protocol", elementNamePattern: ["*:*"] }],
			groups: [
				"builtin",
				["external", "protocol"],
				["internal", "subpath"],
				["parent", "sibling", "index"],
				"unknown",
			],
		},
		overrides: [{ files: ["*.jsonc"], options: { trailingComma: "none" } }],
	},
	lint: {
		ignorePatterns: ["public/**", ".cloudflare/**"],
		jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
		rules: { "vite-plus/prefer-vite-plus-imports": "error" },
		options: { typeAware: true, typeCheck: true },
	},
});
