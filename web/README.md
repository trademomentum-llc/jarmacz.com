# jarmacz.com portfolio

This directory is the active Vite/React site deployed by the existing Vercel project `jarmacz-com`. The Hono/tRPC backend runs as a Node.js Vercel function. Contact submissions are saved in private Vercel Blob storage. No Docker setup is required.

See [the deployment guide](../docs/DEPLOYMENT.md) for production routing, environment variables, inbox access, native Node hosting, verification, and rollback.

## Development

```sh
npm ci
cp .env.example .env
npm run dev -- --host 127.0.0.1
```

The public portfolio and ping route work without optional database or authentication configuration. Set `BLOB_READ_WRITE_TOKEN` to exercise real contact persistence. Leave it unset for the mocked test suite.

```sh
npm run lint
npm run check
npm test
npm run build
npm start
```

`npm run vercel-build` builds the frontend; Vercel packages `api/index.ts` as the function. `npm run build` also bundles `server/boot.ts` for standalone Node hosting. `npm run preview` is static-only.

## Source layout

```text
api/index.ts       Vercel function entry point
server/app.ts      Hono application shared by development and deployment
server/boot.ts     Standalone Node entry point
server/            tRPC routers, optional OAuth/notes modules, tests
contracts/         Shared client/server types
db/                Optional MySQL template schema and migrations
public/            Static assets
src/App.tsx        Portfolio and bundled project content
src/sections/      Portfolio sections, including Contact.tsx
src/config.ts      Optional notes template content
vercel.json        Existing project's build and route configuration
.env.example       Server-only and optional frontend environment keys
```

The optional notes template uses Kimi OAuth and MySQL; neither service is currently configured. Its source and content guidance are retained in `info.md`. Do not treat those optional modules as production dependencies of the portfolio or contact form. The former MySQL contact administration routes were unused; messages are now read privately in Vercel Storage.

The SDK is pinned to `@vercel/blob` 2.4.0, which supports private storage and passes the current audit. The newer 2.9.0 dependency tree introduced a vulnerable transitive Zod version through its optional OIDC tooling. Re-evaluate that upstream tree before upgrading; do not force an incompatible Zod override.
