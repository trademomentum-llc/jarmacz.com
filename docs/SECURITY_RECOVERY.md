# Repository security recovery

This maintenance change addresses the December 8, 2026 request to restore repository checks and remediate the 87 open Dependabot alerts. It extends the previous dependency-only scope to repair the failing lint, type, test, and source-scan gates. The original sealed specifications in the sibling project are preserved.

The root Next.js installation and the web Vite/Hono installation have separate manifests and lockfiles. Each must pass an immutable install, audit, type check, lint, and production build. The web suite must exercise the actual Hono/tRPC routes and the HTTP-client request lifecycle. Dependency coverage is mapped against every installed path in all 87 GitHub alerts. An additional minimatch advisory requires version 11.0.10 in the development-server override.

React state now follows note identity and external subscriptions. Shared noncomponent exports use plain TypeScript modules. KaTeX CSS and fonts come from the installed package. Public routes, authentication requirements, contact behavior, rate limits, and production WSGI deployment remain unchanged.

## Local Flask server

Both development entrypoints (`python app.py` and `python api/app.py`) now bind to `127.0.0.1` by default. `PORT` still defaults to 5000 and `DEBUG` defaults to false. For an intentional development interface override, set `FLASK_HOST` explicitly. Production continues to use a WSGI server such as Gunicorn with its own binding configuration. No SMTP credentials are needed for health checks.

```sh
curl http://127.0.0.1:5000/api/health
```

Expected: HTTP 200 JSON with `status: "healthy"`, version and timestamp. SMTP configuration remains `SMTP_SERVER`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`, and `RECIPIENT_EMAIL`; production must supply `SECRET_KEY`.

## Release gates

Fresh Semgrep security-audit and Gitleaks scans, all applicable checks, independent review, verified signatures, and GitHub branch controls must pass before publication and merge. No alert is dismissed and no scan is disabled. Local zero-audit results do not prove that GitHub alerts have closed; verify the organization repository after merge and rescan. Browser interaction and deployed behavior require separate verification.
