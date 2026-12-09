# Recovery follow-up

- [x] Resume organization Dependabot and verify enabled=true, paused=false.
- [x] Resolve duplicate default/advanced CodeQL setup and verify successful reruns.
- [x] Map all 87 observed alerts to patched lockfile paths; remediate the additional minimatch advisory.
- [x] Pass local audits, lint, types, builds, normal API/runtime checks, tests, and required source/secret scans.
- [x] Remove required approval and last-push approval for jarmacz.com while preserving other controls and other repositories' approval rules.
- [ ] Publish a verified signed recovery head to existing PR #24 and inspect its current-head checks.
- [ ] Resolve any Vercel fork-deployment authorization required for the current recovery head.
- [ ] Merge only after the remaining checks permit it, then verify GitHub alert resolution and post-merge scanning.
- [ ] Verify interactive browser behavior and deployed production integrations separately.
- [ ] Address the 29 root lint warnings and existing bundle-size warnings as follow-up maintenance.

Earlier secret-rotation recommendations remain unverified follow-up items. No credential exposure or completed rotation is established by this dependency recovery.
