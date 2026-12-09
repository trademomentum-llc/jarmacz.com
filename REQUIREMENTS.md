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
