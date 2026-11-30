# Requirements

## Objective

Provide one minimal, reproducible dependency-remediation candidate based on live `main` commit `e03d0b11d8cf145f3566c96e17fb9ccf7fc6fda4` for every medium-or-higher npm Dependabot alert open at validation time.

## Scope

- Cover 30 alerts in the root lockfile and 34 alerts in `web/package-lock.json`.
- Integrate the root Next.js/Biome changes represented by open PR #24 with the tested web remediation.
- Replace stale PR #23's node-server 2.0.10 assumption with node-server 2.1.11 on every installed path.
- Preserve existing application behavior and avoid unrelated source lint or type fixes.
- Keep the candidate uncommitted and make no remote changes.

## Acceptance criteria

1. Fresh immutable installs succeed from both lockfiles.
2. Root and web all-dependency npm audits report zero moderate, high, and critical findings.
3. Web production audit reports zero moderate, high, and critical findings.
4. Root and web production builds pass.
5. Root typecheck and lint pass; web checks are recorded explicitly, including pre-existing source-quality gaps.
6. Focused web development-server tests prove startup, frontend routing, Hono API routing, and shutdown with the fixed dependencies.
7. Every live medium+ alert is mapped to the integrated root or web remediation in `artifacts/jarmacz-publication-readiness.json`.
8. The low KaTeX advisory remains documented and is not hidden or counted as a medium+ success.
9. `AGENTS.md`, `REQUIREMENTS.md`, `DESIGN.md`, `TECHNICAL.md`, `CHANGELOG.md`, and `TODO.md` exist and are visible to Git despite ignore rules.

## Non-goals

- No application feature, UI, API, lint-rule, or type-error redesign.
- No commit, push, pull-request mutation, alert mutation, branch mutation, or repository-settings change.
- No suppression of audit findings and no semver-major downgrade.
