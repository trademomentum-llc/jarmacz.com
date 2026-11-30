# TODO

## Dependency remediation candidate
- [x] Revalidate live `main` and map all 64 medium+ alert paths.
- [x] Integrate root PR #24 scope with the tested web remediation and current Hono fixes.
- [x] Complete fresh candidate verification and record it in `artifacts/jarmacz-publication-readiness.json`.
- [x] Add the repository-local `!/REQUIREMENTS.md` negation and verify all six root records under normal Git configuration.
- [ ] Route the integrated candidate through existing PR #24 after human review; treat PR #23 as stale and incomplete.
- [ ] Revalidate live alerts after an authorized publication; local fixes do not resolve remote alerts.

## Security
- [ ] Rotate application secrets (recommended by Vercel after patching security vulnerabilities).
- [ ] Review any API keys or credentials that may have been exposed.
- [ ] Evaluate KaTeX 0.18.2 or later separately for the remaining low-severity advisory.

## Maintenance
- [ ] Monitor for future Next.js security advisories.
- [ ] Consider enabling Dependabot for automated dependency updates.
- [ ] Review CodeQL scanning results after an authorized push.
- [ ] Add actual web Vitest files and fix the existing web typecheck/lint debt independently of this dependency patch.

## Optional
- [ ] Enable signed commits to satisfy branch protection rules.
- [ ] Run `npm audit` periodically to check for new vulnerabilities.
