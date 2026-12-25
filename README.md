# Runera 2.0

Runera is a running tracker. Log runs, follow your progress on a dashboard and calendar, and generate an AI training program from your profile and recent runs.

The project is a pnpm monorepo:

| Package | What it is |
| --- | --- |
| [`apps/web`](apps/web) | Next.js 16 and React 19 frontend |
| [`apps/api`](apps/api) | Express 5 REST API with MongoDB |
| [`packages/shared`](packages/shared) | TypeScript types shared by both apps |

> **Current status:** the app runs locally and both apps build. Account editing and run splits are unfinished. See [Known issues](docs/ARCHITECTURE.md#known-issues).

## Set up

You need:

- Node.js 20.9 or later (checked with 24.18)
- pnpm 11.18 or later in the 11.x series
- A MongoDB instance, either local or Atlas
- A Google Gemini API key, only for the training program

1. Install dependencies from the repo root:

   ```bash
   pnpm install
   ```

2. Create `apps/api/.env`. All three values are required:

   ```env
   PORT=4000
   MONGO_URI=mongodb://localhost:27017
   TOKEN_KEY=any-long-random-string
   ```

   The API always uses the database `runners-app`, even if the URI names another one.

3. Create `apps/web/.env.local`:

   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api/v1
   # Optional, for the training program:
   NEXT_PUBLIC_GEMINI_API_KEY=your-key
   ```

   The Gemini key is included in the browser code, so anyone using the site can read it. Use a restricted key.

## Run

```bash
pnpm dev
```

Open http://localhost:3000 and sign up. To check the API, open http://localhost:4000/health, which should report `"DBConnection":"connected"`.

Keep the web app on port 3000. It is the only local address the API accepts requests from.

## Commands

Run these from the repo root. `pnpm` commands can fail inside `apps/web`.

| Command | What it does | Status on 2026-12-25 |
| --- | --- | --- |
| `pnpm dev` | Starts the API and web app | Works |
| `pnpm dev:api` / `pnpm dev:web` | Starts one of them | Works |
| `pnpm test:api` | Runs the API tests. Needs `TOKEN_KEY`, but no database. | 264 tests pass |
| `pnpm --filter @runera/web lint` | Lints the web app | Passes with 22 warnings |
| `pnpm build` | Builds both apps. Needs internet access for Google Fonts. | Works, but can [fail at random](docs/ARCHITECTURE.md#known-issues); run it again |

## Documentation

- [Architecture](docs/ARCHITECTURE.md): structure, main flows and known issues
- [Design system](docs/DESIGN_SYSTEM.md): components, tokens and design differences
- [API reference](apps/api/API_DOCS.md) and [API README](apps/api/README.md)
- [API tests](apps/api/test/TEST_DOCUMENTATION.md)
- [AGENTS.md](AGENTS.md): instructions for AI coding agents

## Deployment

Both apps are set up for Vercel, but the deployed versions did not match this repo when checked on 2026-12-25: https://runera.vercel.app served an older build, and the [deployed API](https://runners-api-lac.vercel.app) returned errors. Use a local API for development. Details are in [Not confirmed](docs/ARCHITECTURE.md#not-confirmed).
