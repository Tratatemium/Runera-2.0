# Runera API

REST API for the Runera running tracker: accounts, profiles, run logging and running stats. Built with Node.js, Express 5, MongoDB and TypeScript. Package name: `@runera/api`.

Deployed: https://runners-api-lac.vercel.app/

## Features

- Cookie-based JWT authentication with bcrypt password hashing
- Token versioning to revoke sessions (`logoutAll`, credential changes)
- Profile, running profile (preferences and health considerations) and account management. Account changes require the current password.
- Run CRUD. The API derives `date` and `paceSecPerKm` on write.
- User stats: all-time, yearly and weekly totals, plus personal records (longest run, fastest pace, best 1k/5k/10k/half/marathon)
- Roles (`user` / `admin`) with permission guards (admin, owner-or-admin)
- Input validation and consistent JSON error responses
- Jest + Supertest test suite against an in-memory MongoDB

## Tech Stack

- **Runtime**: Node.js, TypeScript (ESM), `tsx` for development
- **Framework**: Express 5
- **Database**: MongoDB with Mongoose
- **Auth**: `jsonwebtoken` in an HTTP-only cookie, bcrypt
- **Shared types**: `@runera/shared` workspace package
- **Deployment**: Vercel serverless (`serverless-http`)
- **Testing**: Jest (ts-jest), Supertest, MongoDB Memory Server

## Setup

This package lives in a pnpm monorepo. Install from the repo root:

```bash
pnpm install
```

Create `apps/api/.env`:

```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/runners-db
TOKEN_KEY=your-secret-jwt-key-here
```

All three are required: the server throws on startup if any is missing. Use a port other than 3000 if you run the web app alongside it.

## Scripts

From the repo root:

```bash
pnpm dev:api     # start in watch mode (tsx watch src/server.ts)
pnpm test:api    # run the test suite
```

From `apps/api/`:

| Command      | Description                                              |
| ------------ | -------------------------------------------------------- |
| `pnpm dev`   | Start the dev server with `NODE_ENV=development`         |
| `pnpm test`  | Run Jest with `NODE_ENV=test`                            |
| `pnpm build` | Compile TypeScript to `dist/`                            |
| `pnpm start` | Run `dist/index.js` (the serverless handler; see below)  |

> `dist/index.js` exports a request handler for Vercel and doesn't open a port. `node dist/server.js` is meant to run the compiled server, but currently fails because `@runera/shared` has no compiled output. Use `pnpm dev:api` locally; see [Known issues](../../docs/ARCHITECTURE.md#known-issues).

## Entry Points

| File            | Used by        | What it does                                          |
| --------------- | -------------- | ----------------------------------------------------- |
| `src/server.ts` | Local dev      | Connects to MongoDB, then calls `app.listen(PORT)`    |
| `src/index.ts`  | Vercel         | Exports a handler that connects to MongoDB on first request |
| `src/app.ts`    | Both           | Express app: middleware, CORS, routers, error handler |

`vercel.json` rewrites every request to `/api/index.js`.

CORS allows credentials from `http://localhost:3000`, `https://runera.vercel.app` and Vercel preview URLs matching `runera-*.vercel.app`.

## API Overview

See [API_DOCS.md](API_DOCS.md) for request and response details.

**Base URL**: `http://localhost:<PORT>/api/v1`

**Service**
- `GET /`: service status (Vercel root)
- `GET /health`: status, uptime, version and DB connection state (no `/api/v1` prefix)

**Auth** (the token is stored in an HTTP-only cookie)
- `POST /auth/signup`: register
- `POST /auth/login`: log in with username or email (`identifier`) and set the cookie
- `POST /auth/logout`: clear the cookie
- `POST /auth/logoutAll`: invalidate all sessions (requires auth)

**Current user**
- `GET /users/me`: current user
- `GET /users/me/stats`: totals (all-time, year, week) and personal records
- `PATCH /users/me/profile`: name, date of birth, height, weight, gender, running experience. The body is nested under `profile`.
- `PATCH /users/me/running-profile`: `runningPreferences` (available days, max run minutes, runs per week, long-run day, run types, notes) and `health` (items, notes)
- `PATCH /users/me/account`: requires `currentPassword` and at least one of `newEmail`, `newUsername`, `newPassword`

**Runs**
- `POST /users/me/runs`: create a run
- `GET /users/me/runs`: list my runs
- `GET /runs/:id`: get a run by ID
- `PATCH /runs/:id`: update a run (owner or admin)
- `DELETE /runs/:id`: delete a run (owner or admin)

**Admin**
- `GET /users`: all users (admin only)
- `GET /users/:id`: user by ID (admin or self)

## Architecture

```
src/
  routers/       Route definitions; chain validation → auth → guard → controller
  middleware/    checkAuth (cookie JWT), checkPermissions guards, validation, error handler
  controllers/   Request/response handling
  services/      Business logic
  repositories/  Mongoose queries and aggregations (e.g. stats)
  models/        User and Run schemas
  errors/        Typed API errors
  utils/         JWT, password, DB, response and server helpers
  config/        Environment loading and validation
```

**Data**
- **User**: `account` (username, email, last login), `credentials` (bcrypt hash and metadata), `auth.accessTokenVersion`, `profile`, `runningPreferences`, `health`, `role`
- **Run**: `runId` (UUID), `userId`, `runType` (`base`, `recovery`, `tempo`, `longRun`, `interval` or `race`), `startTime`, `date`, `durationSec`, `distanceMeters`, `paceSecPerKm`, plus optional `title`, `notes`, `perceivedEffort` (1–10) and `weather`

## Testing

```bash
pnpm test:api
```

Tests run against MongoDB Memory Server, so no database setup is needed. They do need `TOKEN_KEY`, from `.env` or the shell. The suites live in `test/__tests__/`:

- **auth**: signup, login, session handling
- **runs**: create, read, update, delete
- **users**: profile, running profile, account, stats, admin
- **server**: health check

Fixtures, seeding and helpers are in `test/`. See [test/TEST_DOCUMENTATION.md](test/TEST_DOCUMENTATION.md). `test.http` has manual requests for REST Client.

## License

ISC
