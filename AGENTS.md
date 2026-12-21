# AGENTS.md

## Toolchain

- Development Node.js is pinned only in `package.json#devEngines.runtime`. `mise.toml` provides bootstrap majors; use the global Vite+ CLI with environment management enabled for exact runtime selection. Compatibility CI may override the development pin.

- Node 24 and pnpm (version from `packageManager` in `package.json`; see `mise.toml`).
- Verify with `pnpm install --frozen-lockfile`, `vp run cf-typegen`, `vp check`, `vp test run`. CI runs the same (`.github/workflows/check.yml`, required check `Check`).

## Cloudflare

- The Worker is configured in `cloudflare.config.ts` and built with the `cf` CLI and the Cloudflare Vite plugin. There is no Wrangler configuration file.
- `Env` types are generated into `.cloudflare/types/` (not committed) by `cf dev`, `cf build` or `cf workers types` (`vp run cf-typegen`). `vp check` needs them but does not generate them.

## Dependency updates

- Dependabot opens update PRs (`.github/dependabot.yml`). `.github/workflows/dependabot-triage.yml` enables auto-merge for patch/minor updates (0.x included); GitHub merges them once `Check` passes.
- Not managed by Dependabot: `vite`, `vite-plus`, `vitest`. `vite` is an npm alias for `@voidzero-dev/vite-plus-core`, and `vite`/`vitest` are pinned in `pnpm-workspace.yaml` `overrides`. Update all three together, keeping `package.json` and the overrides in sync.
- Merging to `main` triggers a Cloudflare Workers Builds production deploy. Do not run `cf deploy` or other deploy commands.
