# AGENTS.md (apps/api)

API-specific instructions. Shared guidance (monorepo, shared types, git) is in the [root AGENTS.md](../../AGENTS.md). Endpoint reference: [API_DOCS.md](API_DOCS.md).

## Commands

From the repo root:

```bash
pnpm dev:api                        # tsx watch src/server.ts, NODE_ENV=development
pnpm test:api                       # Jest + Supertest against MongoDB Memory Server
pnpm --filter @runera/api build     # tsc → dist/
```

From `apps/api/`, the same scripts are `pnpm dev`, `pnpm test` and `pnpm build`.

## Checks before finishing

- `pnpm test:api` passes. The tests need no database, but they do need `TOKEN_KEY`, from `apps/api/.env` or the shell.
- `pnpm --filter @runera/api build` passes.

## Environment

`apps/api/.env` needs `PORT`, `MONGO_URI` and `TOKEN_KEY`. All three are required, and `src/config/env.config.ts` throws on startup without them.

Locally, use a port other than 3000. The web app runs on 3000, and CORS (`src/app.ts`) only allows `http://localhost:3000`, `https://runera.vercel.app` and `runera-*.vercel.app` previews.

## Conventions (`src/`)

- **Layering.** Requests flow router → middleware → controller → service → repository → model:
  - Controllers only read `req`, call a service, and respond with `sendSuccess` (`utils/response.utils.ts`).
  - Services hold the business logic.
  - Repositories are the only place that touches Mongoose.
- **Middleware order on routes.** Validation runs first (`middleware/validation/*`), then `checkAuth`, then `checkPermissions({ mode, param, type })`, then the controller. Follow the existing routers.
- **Errors.** Throw the typed errors from `errors/errors.ts` (`ValidationError`, `AuthError` and so on) and let `apiErrorHandler` format them. Don't send error responses from controllers.
- **Response shape.** `{ status: "success", data, ...extra }`. Error responses come from the error middleware.
- **Imports.** ESM with `NodeNext` resolution, so relative imports need the `.js` extension (`./foo.js`, even for `.ts` files).
- **Mongoose models.** Use string UUID ids (`runId`, `userId`), not `_id`. Mongo internals are stripped in `toJSON`.
- **Auth.** The JWT is stored in an HTTP-only cookie. Changing credentials or calling `logoutAll` must bump `auth.accessTokenVersion` so older tokens are rejected.
- **Entry points.** `src/server.ts` runs locally and calls `listen`. `src/index.ts` is the Vercel handler, which connects to the DB on first request. `src/app.ts` is shared by both. Keep both entry points working.

## Adding or changing an endpoint

1. Add or update the request and response types in `packages/shared` (see the root AGENTS.md).
2. Add validation, router wiring, controller, service and repository, following the layering above.
3. Add tests under `test/__tests__/<area>/`, reusing `test/helpers/` (auth, requests, seeding, assertions) and `test/fixtures/`.
4. Document the endpoint in `API_DOCS.md` and list it in `README.md`.

## Gotchas

- `pnpm start` runs `dist/index.js`, the serverless handler, which doesn't listen on a port. To run the compiled server locally, use `node dist/server.js` with `NODE_ENV=development`. Otherwise the session cookie is `Secure` and `SameSite=None`, and the browser may drop it on `http://localhost`.
- Import only types from `@runera/shared`. It has no compiled output, so a value import breaks `dist/`.
- Jest maps `@runera/shared` straight to `packages/shared/index.ts` (see `jest.moduleNameMapper` in `package.json`).
