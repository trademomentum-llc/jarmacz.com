# Design

## Candidate architecture

The candidate has two independent npm installation roots:

1. **Root Next.js application**: Next.js 16.4.6 replaces vulnerable 16.2.10. The lockfile refreshes vulnerable Next.js image, CSS, and identifier transitive dependencies. Biome 2.6.6 replaces the removed `next lint` command, and `typecheck` remains a separate TypeScript gate.
2. **Web Vite/Hono application**: direct dependencies move to the minimum suitable patched releases and the lockfile refreshes affected transitive packages. The production server uses `@hono/node-server` 2.1.11.

## Hono development-server design

`@hono/vite-dev-server` is required by `vite.config.ts`; removing it would break development. Its runtime surface is limited to `getRequestListener` and `minimatch`. Both APIs exist with compatible call signatures in the fixed versions, and both fixed versions support Node 20.

The override design is deliberately narrow:

- `@hono/node-server: $@hono/node-server` references the direct 2.1.11 dependency, eliminating the vulnerable nested 1.x server without version drift.
- Only the dev-server's `minimatch` dependency is pinned to 11.0.9. Other consumers retain their own compatible versions.
- No audit suppression, downgrade, replacement framework, or application-source rewrite is used.

The design is retained only because actual Vite startup, frontend request, Hono API request, SIGTERM shutdown, and port-closure tests pass with these overrides.

## Documentation and evidence

The six root records describe scope, design, technical versions, changes, and remaining work. `artifacts/jarmacz-publication-readiness.json` is the point-in-time evidence record containing the exact base, file inventory, commands, outcomes, alert mapping, residual gates, and publication-route recommendation.
