# Repository Guidelines

## Project Structure & Module Organization
- Root `.html` pages power the marketing site; reuse naming patterns such as `framework-name.html`.
- `styles/main.css` centralizes design tokens and layout; extend inside the existing comment sections and avoid inline rules.
- `js/main.js` houses ES6 classes for navigation, counters, and canvas work; add behavior via new classes that reuse the shared utilities.
- `api/app.py` exposes the Flask contact endpoints; append helpers beside the section headers already in place.
- `docs/` stores deployment decks and `requirements.txt`, while `images/` holds raster assets—compress uploads before committing.

## Build, Test, and Development Commands
- `python3 -m venv .venv && source .venv/bin/activate` — create and enter a local virtual environment.
- `pip install -r docs/requirements.txt` — install the Flask stack used in production.
- `FLASK_APP=api/app.py flask run --reload` or `python api/app.py` — serve the API on port 5000 with existing rate limits.
- `python -m http.server 8080 --directory .` — preview static pages at `http://localhost:8080/index.html`.
- `curl http://127.0.0.1:5000/api/health` — quick smoke test for the API.

## Coding Style & Naming Conventions
- HTML/CSS/JS use 4-space indentation and descriptive, dash-separated class names (`.hero-content`, `.neural-grid`); comment sections follow the `// ========================================` motif.
- Favor ES6 classes and pure utilities in `js/main.js`; export-free modules keep functions scoped.
- Keep styling changes in `styles/main.css`, leveraging existing custom properties; avoid inline colors.
- Backend code adheres to PEP 8; type hints and docstrings are expected for new helpers.

## Testing Guidelines
- Run the web API tests and Flask startup/health tests below; also validate affected API and browser behavior.
- When adding endpoints, include a `curl` example in the PR description and capture expected JSON responses.
- Target happy-path coverage with `flask.testing.FlaskClient` before introducing complex logic; place future tests under `api/tests/`.

## Commit & Pull Request Guidelines
- Commit messages follow short, imperative lines (`Add health check logging`, `Sync deployment notes`); group related work per commit.
- PRs should summarize scope, link tracked initiatives, list local verification (commands above), and attach screenshots for UI changes.
- Flag secrets via `.env` in `.gitignore` and call out required env vars (`SMTP_*`, `SECRET_KEY`) in the PR body.

## Security & Configuration Tips
- Never hard-code credentials; load them from environment variables and document defaults in `docs/DEPLOYMENT.md`.
- Rate limits guard against abuse; adjust thresholds in `api/app.py` only after discussing operational impact.
- Use TLS when testing email flows; confirm SMTP credentials through a non-root account before merging.

## Security Recovery Maintenance
- Current recovery requirements are in `REQUIREMENTS.md`, design in `DESIGN.md`, and technical verification in `TECHNICAL.md`.
- The December 8 recovery includes the dependency, lint, type, test, and source-scan fixes required to restore repository checks.
- Web tests run with `npm --prefix web test`; Flask tests run with `python3 -m unittest discover -s api/tests -v` after installing the API requirements.
- Keep root and web installs/audits separate. Preserve all installed-path advisory mappings and report warnings and unavailable browser/deployment checks explicitly.
- Recovery PR #24 has merged. Publish subsequent changes through pull requests with verified signatures and passing applicable checks. The user removed required reviewer approval; security/quality checks, pull-request routing, and review-thread resolution remain enforced.

## Deployment policy
- Keep this site free of Docker/container build, deployment, and runtime dependencies; do not reintroduce a Dockerfile, Compose, or Kubernetes setup.
- The active Vercel project builds `web/`. Follow `docs/DEPLOYMENT.md`; root Next.js and cPanel/Flask material are separate variants.
- Keep implementation modules and tests under `web/server/`. Only Vercel function entrypoints belong in `web/api/`; importing them must not start listeners.
- Preserve private contact storage. Keep `BLOB_READ_WRITE_TOKEN` server-only; never expose message records or storage tokens through public routes or frontend variables.
- Verify persistence separately from ping/build success. Document configured integrations honestly; the optional MySQL/Kimi modules are not configured in production.
