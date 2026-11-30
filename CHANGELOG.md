# Changelog

## Unreleased

### Security

- Integrated remediation for all 64 live medium-or-higher npm Dependabot alert paths: 30 root and 34 web.
- Upgraded Next.js to 16.4.6 and refreshed vulnerable root transitive dependencies.
- Upgraded vulnerable web runtime and development dependencies to patched releases.
- Replaced stale node-server 2.0.10 remediation with 2.1.11 on every installed path.
- Resolved the Hono development server's node-server and minimatch chains with focused, behavior-tested overrides.

### Tooling

- Replaced removed `next lint` with Biome and added an explicit root TypeScript typecheck command.
- Added the required requirements, design, technical, changelog, and task records for this candidate.
- Added the repository-local root-anchored `!/REQUIREMENTS.md` negation so normal Git status exposes the requirements record without forced staging or configuration overrides.

### Known residual

- Preserved one low-severity KaTeX advisory explicitly; no medium+ finding is suppressed.
- Left unrelated pre-existing web source lint/type issues and the absence of test files for separate work.
