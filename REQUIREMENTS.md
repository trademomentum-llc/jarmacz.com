# Security recovery requirements

## Objective

Restore the repository checks and remediate all 87 open npm Dependabot alerts observed on December 8, 2026. Continue the existing dependency PR #24 against organization main. This maintenance scope supersedes the earlier dependency-only candidate's 64-alert snapshot and its uncommitted-only delivery limit.

## Scope

- Upgrade the independent root Next.js and web Vite/Hono dependency graphs, including low-severity findings.
- Repair existing lint, type, test, and source-scan failures needed to validate the dependency update.
- Preserve site content, contact behavior, authentication boundaries, rate limits, production WSGI deployment, and the advanced CodeQL workflow.
- Preserve the sibling project's immutable requirements, design, and technical specifications.
- Publish the validated recovery through the existing PR. Independent reviewer approval was removed at the user's request; signatures and security/quality controls remain required.

## Acceptance criteria

1. Immutable installs succeed independently at root and in web.
2. Root/web all-dependency audits and web production audit report zero vulnerabilities at every severity.
3. Every one of the 87 observed GitHub alerts maps to patched versions on every installed lockfile path.
4. Root/web lint, type checks, and production builds pass; warnings remain explicitly recorded.
5. Eight normal web API/client tests and three Flask tests pass. Flask tests cover both development entrypoints and health endpoints without sending email or opening sockets.
6. Vite development and bundled production startup, frontend/API routing, session requirements, referenced assets, shutdown, and port closure pass on loopback.
7. The four application equations render in both KaTeX display modes, with CSS/fonts supplied by the locked dependency.
8. Fresh strict Semgrep security-audit and Gitleaks source scans have no findings; required scans have no parsing errors.
9. Existing PR documentation and current evidence are available in the repository. Do not publish credentials, private alert payloads, generated build output, or caches.
10. Verify the signed published head, current-head checks, merge, and GitHub alert rescan separately. Local audit results do not establish remote alert closure or deployment.

## Limits

No feature redesign, alert dismissal, scan suppression, review impersonation, or unverified secret-rotation claim. Browser interaction was unavailable during local verification; recorded evidence covers automated source, API, rendering, build, and asset checks. Production database, OAuth, and SMTP integrations were not contacted.

## Current scope: deployment without containers and contact backend

The user selected the existing Vercel project for the API, confirmed there is no existing database/authentication setup, and requested a backend for form submissions. This adds the following scope to the completed security recovery:

- NC1: Remove unused Docker build/ignore files and obsolete container deployment claims. CI and supported native commands require no container engine.
- NC2: Keep the existing Vercel project and public domains. Route API requests to one Node.js function; preserve frontend route and asset behavior.
- NC3: Separate import-safe Hono application code from standalone Node startup. API internals/tests must not become independent Vercel functions.
- NC4: Save validated contact submissions to private Vercel Blob storage. Return success only after persistence; expose only a receipt. Preserve the public form and existing direct contact details. No visitor login or email notification service is introduced.
- NC5: Keep storage credentials server-only and separate preview/development records from the production inbox. Optional unconfigured MySQL/OAuth features must not prevent public routes from starting.
- NC6: Record current deployment/operations and the no-container policy. Preserve existing authentication boundaries, Flask rate limits, sibling sealed specifications, and advanced CodeQL.
- NC7: Fresh audits, lint/types/tests/builds, native smoke checks, strict source/secret scans, signed publication, current-head CI, preview verification, and post-merge production checks must pass. Verify one synthetic stored submission and remove only that test record. Record any unavailable check explicitly.

Provider-managed internal infrastructure is outside the repository's control. This requirement governs the application's build, runtime, and deployment configuration. Existing Vercel usage billing applies; no plan upgrade or unrelated service is authorized.
