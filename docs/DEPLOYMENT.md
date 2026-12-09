# Deployment without containers

## Current site

The existing Vercel project `jarmacz-com` serves `jarmacz.com` and `www.jarmacz.com` from `web/`. It uses the Vite framework, Node.js 24.x, `npm ci`, `npm run vercel-build`, and the static output `dist/public`. `web/vercel.json` owns these build and route settings. GitHub main triggers the production deployment; pull requests use previews.

The site does not require Docker, a container registry, Kubernetes, or a local container engine. CI uses Node directly on GitHub-hosted runners. The obsolete Dockerfile and Docker ignore file have been removed. This describes application configuration; it does not assert how a hosting provider implements its internal infrastructure.

`web/api/index.ts` exports one Node.js Vercel function. Requests under `/api` are routed there before frontend fallback. The Hono application and internal modules live in `web/server/`, outside Vercel's automatic function directory. Importing the function does not start a standalone listener. Frontend routes continue to use `index.html`; assets and images retain their file routes.

## Contact submissions

The public form calls `POST /api/trpc/contacts.submit`. It validates a name (1–255 characters), email (up to 320), and message (1–10,000), then writes a JSON record to a **private** Vercel Blob store. A receipt is returned only after the write succeeds. No visitor login, MySQL database, or email provider is required. This stores messages; it does not send email notifications.

Connect a private store to this project with the server-only `BLOB_READ_WRITE_TOKEN` environment variable. Do not create a public store for contact data, expose its token through a `VITE_` variable, or commit the token. Vercel creates the environment variable when the store is connected. Keep production and preview scopes configured separately as required by the connection.

Records use `contacts/production/YYYY-MM-DD/<receipt>.json` in production, `contacts/preview/` for previews, and `contacts/development/` locally. Filenames contain no visitor details. API responses contain only the receipt ID; there is no public listing or download endpoint.

To read messages, open the Vercel project, select Storage, open its private contact store, and browse `contacts/production/`. Authorized team members can inspect/download records there. Review this inbox regularly; remove records from the dashboard when no longer needed. Preview records are separate from the production inbox. Storage uses the account's existing Vercel plan and [usage-based Blob pricing](https://vercel.com/docs/vercel-blob/usage-and-pricing); no plan upgrade is part of this change.

The site has no configured database or Kimi authentication service. Those optional template modules remain available in source, but are not part of contact submission. They require `DATABASE_URL`, `APP_ID`, `APP_SECRET`, `KIMI_AUTH_URL`, `KIMI_OPEN_URL`, and, for an administrator, `OWNER_UNION_ID` before use. Frontend OAuth settings (`VITE_APP_ID`, `VITE_KIMI_AUTH_URL`) are public values; never put a secret in them. The portfolio uses its existing bundled content while database project queries are unavailable. Do not run database migrations against an unspecified target.

Missing integration configuration produces a JSON service-unavailable response when that feature is used. Public ping and JSON API 404 responses do not depend on optional credentials. Session-required routes still reject unauthenticated requests.

## Local development and native Node deployment

From `web/`, with a supported Node.js runtime (production uses Node 24):

```sh
npm ci
cp .env.example .env
# Set BLOB_READ_WRITE_TOKEN only when testing real private storage.
npm run dev -- --host 127.0.0.1
```

For a standalone Node process:

```sh
npm run build
PORT=3000 npm start
```

`server/boot.ts` is the standalone entry point; it serves the bundled frontend and Hono API. Place that process behind the host's TLS reverse proxy and process supervisor. Its listener is controlled by the Node server adapter; local verification restricts it to loopback in the test harness. No image build or container service is involved. `npm run preview` serves only Vite assets; it is not the API server.

Read-only API checks:

```sh
curl -i http://127.0.0.1:3000/api/trpc/ping
# 200 application/json: result.data.json includes {"ok":true,"ts":...}
curl -i http://127.0.0.1:3000/api/trpc/auth.me
# 401 JSON when no session is present
curl -i http://127.0.0.1:3000/api/does-not-exist
# 404 application/json: {"error":"Not Found"}
```

With a private test store configured, a normal test submission is:

```sh
curl -i http://127.0.0.1:3000/api/trpc/contacts.submit \
  -H 'Content-Type: application/json' \
  --data '{"json":{"name":"Deployment test","email":"test@example.invalid","message":"Synthetic deployment check"}}'
# 200 JSON: result.data.json.id is the saved record's receipt
```

Confirm the private record exists, then remove only that synthetic record. A successful ping alone does not verify persistence. Local tests mock storage and do not send email or use production credentials.

## Other source variants

The root Next.js app is an alternative implementation, not the active Vercel project's source. Run `npm ci`, `npm run dev`, or `npm run build` followed by `npm start` at repository root. See `README_NEXTJS.md`.

Root HTML and the Flask entrypoints are the older native Apache/WSGI deployment. Preview static pages with `python3 -m http.server 8080 --directory .`. For the Flask API:

```sh
python3 -m venv .venv
. .venv/bin/activate
pip install -r api/requirements.txt
python api/app.py
# Native production example, behind a TLS reverse proxy:
gunicorn --bind 127.0.0.1:5000 api.app:app
```

Flask health is `GET /api/health`; email delivery needs the existing `SMTP_*` and `SECRET_KEY` configuration. Its rate limits are unchanged. The root `DEPLOYMENT.md` and `.cpanel.yml` are historical cPanel material, not instructions for the current Vercel project.

## Verification and rollback

Run the root/web checks in `TECHNICAL.md`, plus `npm --prefix web test`. Before merge, verify the exact signed head, current-base CI, Vercel preview, JSON API responses, frontend assets, and one synthetic private submission. After merge, repeat production routing and persistence checks. Preserve the advanced CodeQL workflow and required source/secret scans.

If deployment fails, use Vercel's previous ready deployment while repairing the PR. That previous frontend deployment has the known API routing defect; rollback restores the prior site but does not repair contact persistence. Retain the private store and its records during code rollback. Never delete real submissions as deployment cleanup.
