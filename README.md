# Runera 2.0

Runera is a running tracker: log runs, see your progress on a dashboard and calendar, and generate an AI training program from your profile and recent runs.

This is a pnpm monorepo with an Express + MongoDB REST API, a Next.js frontend, and a shared TypeScript types package.

Live: https://runera.vercel.app/

## Features

- **Accounts**: sign up, log in, log out, and "log out everywhere". Auth uses a JWT in an HTTP-only cookie, with token versioning so sessions can be revoked.
- **Run logging**: create, view, edit and delete runs. Each run has a type (base, recovery, tempo, long run, interval, race), distance, duration, perceived effort (1–10), weather, title and notes. The API computes pace and date on write.
- **Dashboard**: stats panel (total runs, time, distance), a calendar of runs with per-day details, and the run list.
- **Run details**: pace scale, effort circle and a splits chart.
- **Profiles**: personal profile (name, date of birth, height, weight, gender, experience), running profile (available days, max run length, runs per week, long-run day, preferred run types, health considerations), and account settings (email, username, password, all requiring the current password).
- **AI training program**: enter a goal and a date range, and Google Gemini builds a week-by-week plan from your profile, preferences and last 10 runs.
- **Admin**: `user` / `admin` roles. Admins can list and read all users.

## Packages

| Package                              | Description                                            |
| ------------------------------------ | ------------------------------------------------------ |
| [`apps/api`](apps/api)               | Express 5 REST API with MongoDB (Mongoose), deployable to Vercel |
| [`apps/web`](apps/web)               | Next.js 16 / React 19 frontend                          |
| [`packages/shared`](packages/shared) | `@runera/shared`: request/response and domain types, plus shared utils |

## Tech Stack

- **Package manager**: pnpm workspaces (pnpm 11)
- **API**: Node.js, Express 5, MongoDB + Mongoose, JWT (`jsonwebtoken`), bcrypt, `serverless-http`
- **Web**: Next.js 16 (App Router), React 19, TypeScript, CSS Modules, Recharts, react-day-picker, react-icons, `@google/genai`
- **Testing**: Jest, Supertest, MongoDB Memory Server

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm 11+
- A MongoDB instance (local or Atlas) for running the API
- A Google Gemini API key, if you want the training program feature

### Install

```bash
pnpm install
```

### Environment variables

**`apps/api/.env`**

```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/runners-db
TOKEN_KEY=your-secret-jwt-key-here
```

All three are required. The API won't start without them.

**`apps/web/.env.local`**

```env
# Local API, or the deployed one: https://runners-api-lac.vercel.app/api/v1
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api/v1
# Optional: enables the AI training program page
NEXT_PUBLIC_GEMINI_API_KEY=your-gemini-api-key
```

> Next.js runs on port 3000 by default, so give the API a different `PORT` when running both locally.
>
> `NEXT_PUBLIC_GEMINI_API_KEY` is bundled into the browser code. Use a restricted key.

## Scripts

Run from the monorepo root:

| Command         | Description                        |
| --------------- | ---------------------------------- |
| `pnpm dev`      | Start API and web in parallel      |
| `pnpm dev:api`  | Start the API only (`tsx watch`)   |
| `pnpm dev:web`  | Start the web app only             |
| `pnpm test:api` | Run the API test suite             |
| `pnpm build`    | Build all packages                 |

Lint the web app with `pnpm --filter @runera/web lint`.

## Project Structure

```
apps/
  api/
    src/
      routers/        Route definitions (auth, users, runs, health)
      middleware/     Auth, permission guards, validation, error handling
      controllers/    Request/response handling
      services/       Business logic
      repositories/   Database access
      models/         Mongoose schemas (User, Run)
      utils/          JWT, password, DB, response helpers
      server.ts       Local server entry
      index.ts        Serverless (Vercel) handler
    test/             Jest + Supertest suites, fixtures and helpers
  web/
    src/
      app/            App Router pages (landing, login, signup, user/*)
      components/     UI kit, layout, auth, runs, calendar, stats, program
      context/        Auth, runs and dialog providers
      hooks/          Data and form hooks
      api/            Fetch client and endpoint wrappers
packages/
  shared/             Types shared by api and web
```

## API Overview

Base URL: `/api/v1` (health check at `/health`).

| Area  | Endpoints |
| ----- | --------- |
| Auth  | `POST /auth/signup`, `/auth/login`, `/auth/logout`, `/auth/logoutAll` |
| Me    | `GET /users/me`, `GET /users/me/stats`, `PATCH /users/me/profile`, `/users/me/running-profile`, `/users/me/account` |
| Runs  | `POST /users/me/runs`, `GET /users/me/runs`, `GET / PATCH / DELETE /runs/:id` |
| Admin | `GET /users`, `GET /users/:id` |

Full reference: [apps/api/API_DOCS.md](apps/api/API_DOCS.md).

## Deployment

Both apps are deployed on Vercel. The API runs as a serverless function: [`apps/api/vercel.json`](apps/api/vercel.json) rewrites every request to `api/index.js`, and [`src/index.ts`](apps/api/src/index.ts) connects to MongoDB on first request.

## See Also

- [API docs](apps/api/API_DOCS.md)
- [API README](apps/api/README.md)
- [API test documentation](apps/api/test/TEST_DOCUMENTATION.md)
- [Web README](apps/web/README.md)
- [Design notes](apps/web/DESIGN.md)
