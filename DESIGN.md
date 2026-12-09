# Security recovery design

The root Next.js installation and web Vite/Hono installation have independent lockfiles and verification gates. Fixed package versions are selected from current advisory evidence, then validated with immutable installs, ordinary application behavior, and both production builds.

The Hono development plugin remains installed. Its node-server override references the direct @hono/node-server dependency so all installed copies use the patched 2.1.11 release. The plugin's minimatch override is scoped to 11.0.10. Development and production route tests validate these cross-major overrides.

KaTeX JavaScript, CSS, and fonts now come from the same locked 0.18.2 package. Source-defined equations and their existing rendering options are preserved.

React components reset editor state by note identity and subscribe to external carousel/media state with useSyncExternalStore. Shared noncomponent exports move into TypeScript modules so component files satisfy Fast Refresh checks. The D3 simulation uses its actual node/link types. No lint rule is disabled to resolve the web failures.

The HTTP client clears its timeout on every completion path, including network errors. Flask development entrypoints default to loopback; FLASK_HOST remains an explicit interface override. Production WSGI binding and rate limits are unchanged.

The advanced CodeQL workflow remains active. The conflicting GitHub default setup was removed, and Dependabot was resumed separately from this source patch. At the user's request, jarmacz.com requires zero reviewer approvals and no independent last-push approval; other effective protections and other repositories' approval rules are preserved.

REQUIREMENTS.md owns acceptance criteria. TECHNICAL.md records commands and versions. artifacts/jarmacz-publication-readiness.json records the tested input hashes and observed results. Publication, merge, deployment, and alert closure are distinct outcomes.

## Vercel API and contact persistence

The API implementation moves to `web/server/` so Vercel creates only the intended `web/api/index.ts` function. That function exports a Web-standard fetch handler around Hono. Vite development imports the same application; `server/boot.ts` owns the standalone listener and static-file serving. Explicit API rewrites precede SPA fallback.

Configuration is validated lazily at the feature boundary. Public health and API errors need no MySQL/OAuth credentials; authenticated routes retain their existing checks. The contact mutation uses private Vercel Blob storage, with generated receipt paths and environment prefixes. Only an acknowledged write produces success. Storage failures produce a JSON service error and no success receipt; logs exclude submitted content and credentials. There is no public read/list API for submissions. Existing template database/authentication modules remain unconfigured.

REQUIREMENTS.md owns the NC criteria. docs/DEPLOYMENT.md describes inbox operations, environment configuration, native alternatives, and rollback. The removed Dockerfile was not used by the existing Vercel build.
