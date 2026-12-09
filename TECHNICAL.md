# Security recovery technical reference

Repository: trademomentum-llc/jarmacz.com. Integration base: f4292a792130f03b7276810428907481f242e2e5. Existing PR #24 head before recovery: b3c0536d4ee925748bd6a991ae3abbe30b7c10aa. Dependency inputs incorporate the unpublished candidate 77a4f1040d1f2462580989270588689d2f7d1e80 and update its minimatch override to 11.0.10.

Validation used Node 26.14.0, npm 11.21.3, and Python 3.15.2. Root requires Node >=20.9; web tooling requires a compatible current Node runtime. Lockfiles and evidence hashes identify the actual installed graph.

## Selected dependency versions

- Root: Next.js 16.4.6; Biome 2.6.6; postcss >=8.5.23 and nanoid >=3.3.18 overrides.
- Web: @hono/node-server 2.1.11, hono 4.13.16, react-router 7.18.5, katex 0.18.2, vite 7.3.7, vitest 4.1.12, cross-spawn 7.1.2, and scoped minimatch 11.0.10.
- Other updated dependency paths are described by the complete lockfiles and public advisory mapping in the evidence record.

## Verification commands

```sh
npm ci
npm audit --json
npm run lint
npm run typecheck
npm run build
npm --prefix web ci
npm --prefix web audit --json
npm --prefix web audit --omit=dev --json
npm --prefix web run lint
npm --prefix web run check
npm --prefix web test
npm --prefix web run build
python3 -m unittest discover -s api/tests -v
```

Install api/requirements.txt in a virtual environment before running the Flask tests. Tests use normal health/API calls and mocked HTTP requests; no production credentials are needed. See docs/SECURITY_RECOVERY.md for the Flask development binding and environment variables.

Development and production smoke checks use allocated loopback ports and dummy environment values pointing at .invalid hosts or an unused local database port. The production harness restricts the listener to loopback without altering the built application. It checks HTML, JSON 404, public ping, unauthenticated user response, client-side route fallback, JavaScript, KaTeX CSS/font assets, and port closure.

The required source scan is Semgrep p/security-audit with --error, --strict, --metrics=off, and --disable-version-check. Gitleaks scans all publication source with redacted output. Generated Next.js preview keys are build artifacts and are not published. Root lint has 29 existing warnings; web lint has no errors or warnings. Browser interaction and live production integrations remain unverified.

## Container removal and Vercel repair verification

The follow-up starts at organization main `2a9ab84f5a466896a7e7d68bf9f0289b52650ca9`. Original failure evidence: the public `/api/trpc/ping` returned the frontend HTML document. The project had no configured environment variables; the user confirmed no database/authentication setup.

In addition to the commands above, `web/server/vercel.test.ts` checks the actual function export in production mode with integration variables absent: no listener on import, JSON ping, session requirement, API 404, and explicit unavailable-storage behavior. `contacts.test.ts` verifies private persistence, receipt-only responses, preview separation, ordinary input validation, and storage failure. These local tests mock Blob; preview/production persistence must be checked separately using synthetic records.

Deployment uses the current Vercel Node.js Web-standard function export, supported by the provider documentation at https://vercel.com/docs/functions/runtimes/node-js. Server imports use relative paths because the provider compiler does not support TypeScript project-reference/path mapping resolution. `@vercel/blob` 2.4.0 is pinned to avoid the newer SDK's vulnerable transitive Zod tree. No scan suppression or cross-major dependency override is introduced.

The complete command evidence is retained locally under `/private/tmp/jarmacz-no-container-20261209` and `/private/tmp/jarmacz-pr-followup-20261209/no-container-final`. These paths are local evidence, not deployed files. See docs/DEPLOYMENT.md for the observable production checks.

The first Vercel preview exposed TS2835 errors because its NodeNext compiler requires explicit relative-import extensions. Backend, database, and contract imports now use `.js` specifiers, which TypeScript resolves to the source `.ts` files. `tsconfig.vercel.json` adds NodeNext compilation of the real function entrypoint to `npm run check`, alongside existing bundler-mode checks.
