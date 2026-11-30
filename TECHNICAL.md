# Technical Reference

## Base and runtime

- Repository: `trademomentum-llc/jarmacz.com`
- Default branch: `main`
- Base commit: `e03d0b11d8cf145f3566c96e17fb9ccf7fc6fda4`
- Root runtime requirement: Node `>=20.9.0`
- Validation runtime: Node 24 with npm 11

## Root dependency changes

- `next`: `^16.4.6`
- `@biomejs/biome`: `2.6.6`
- `postcss` override: `^8.5.23`
- `nanoid` override: `^3.3.18`
- `lint`: `biome lint src`
- `typecheck`: `tsc --noEmit`

## Web direct dependency changes

- `@hono/node-server`: `^2.1.11`
- `hono`: `^4.13.16`
- `js-yaml`: `^4.3.2`
- `mysql2`: `^3.23.1`
- `react-router`: `^7.18.2`
- `zod`: `^4.6.6`
- `postcss`: `^8.5.23`
- `typescript-eslint`: `^8.74.0`
- `vite`: `^7.3.7`
- `vitest`: `^4.1.12`

The lockfile also updates affected instances of `@vitest/mocker`, `baseline-browser-mapping`, `brace-expansion`, `browserslist`, `nanoid`, `postcss-selector-parser`, `source-map-js`, and their required dependencies.

## Hono override contract

- `@hono/node-server` resolves to 2.1.11 for both production and `@hono/vite-dev-server`.
- `@hono/vite-dev-server` uses `minimatch` 11.0.9.
- No `node_modules/@hono/vite-dev-server/node_modules/@hono/node-server` vulnerable nested entry remains.

## Verification commands

Run from the candidate repository root unless a `web` prefix is shown:

```sh
npm ci
npm audit --json
npm run typecheck
npm run lint
npm run build

npm --prefix web ci
npm --prefix web audit --json
npm --prefix web audit --omit=dev --json
npm --prefix web run check
npm --prefix web test
npm --prefix web run build
```

The focused development smoke starts local Vite on an allocated loopback port, checks `/` for 200 HTML, checks an unknown `/api/*` route for Hono's expected 404 JSON, sends SIGTERM, and verifies the port closes. It uses only loopback dummy URLs and requires no credentials or external service.

## Explicit residual

`katex` 0.17.x retains low-severity GHSA-238p-pmpm-9mq7. It is outside the medium+ remediation target and is not suppressed. Fresh command outcomes and publication gates are recorded in `artifacts/jarmacz-publication-readiness.json`.
