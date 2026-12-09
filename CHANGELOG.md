# Changelog

## Unreleased - December 8, 2026 recovery

- Remediate all 87 observed npm Dependabot alerts across the two lockfiles and the additional minimatch 11.0.9 advisory. Fresh local audits report zero vulnerabilities.
- Integrate Next.js 16.4.6, patched web runtime/tooling dependencies, and matching local KaTeX CSS/font assets.
- Restore root lint/type commands and repair web lint/type failures without disabling web rules.
- Add eight web API/client tests and three Flask startup/health tests; clear HTTP timeout resources on failure.
- Default Flask development listeners to loopback with an explicit FLASK_HOST override.
- Preserve the advanced CodeQL workflow and update requirements, design, technical, and verification records for the recovery.

Repository settings repaired separately: Dependabot resumed; conflicting default CodeQL setup removed; CodeQL reruns passed; required reviewer approval removed only for this repository at the user's request. Remote alert closure and deployed behavior are verified separately after merge.

## Deployment without containers and form persistence

- Remove the unused Dockerfile/ignore file, record the no-container policy, and correct current versus historical deployment documentation.
- Route `/api` to a single Vercel Node.js function and separate Hono application imports from standalone listener startup.
- Store contact submissions privately in Vercel Blob with receipts returned after successful writes; keep the existing form and direct contact details.
- Avoid requiring unconfigured MySQL/Kimi services for public routes. Add function/persistence regression checks and preserve advanced CodeQL and signature controls.
