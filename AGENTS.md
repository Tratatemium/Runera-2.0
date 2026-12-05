# AGENTS.md

Instructions for AI coding agents working in this repo. For a human-facing overview, see [README.md](README.md).

This file holds guidance shared across the monorepo. Each app has its own AGENTS.md with its commands, checks and conventions. Read the one for the app you're changing:

- [apps/api/AGENTS.md](apps/api/AGENTS.md): Express API
- [apps/web/AGENTS.md](apps/web/AGENTS.md): Next.js frontend. It includes a warning that this Next.js version has breaking changes, so read it before writing web code.

## Project

Runera is a running tracker in a pnpm monorepo:

- `apps/api`: Express 5 + MongoDB (Mongoose) REST API, TypeScript ESM, deployed to Vercel as a serverless function.
- `apps/web`: Next.js 16 (App Router) + React 19 frontend with CSS Modules, deployed to Vercel.
- `packages/shared`: `@runera/shared`, the request/response and domain types used by both apps.

## Workspace commands

Run from the repo root. Use pnpm (v11), never npm or yarn.

```bash
pnpm install       # install all workspaces
pnpm dev           # api + web in parallel
pnpm build         # build every package
```

To run a script in one package, use `pnpm --filter @runera/api <script>` or `pnpm --filter @runera/web <script>`. App-specific commands are in each app's AGENTS.md.

## Environment

Each app has its own env file, described in its AGENTS.md:

- `apps/api/.env`
- `apps/web/.env.local`

Never commit env files or print their values.

## Shared types (`packages/shared`)

- When an API request or response shape changes, update `packages/shared` first, then the API, then the web app.
- Export new types from `packages/shared/index.ts`.
- The package has no build step. Both apps consume the TypeScript source directly.
- After changing shared types, run the checks for both apps.

## Cross-app changes

- A change to an API contract usually touches all three packages. Keep them in one branch and PR.
- Keep the docs in step with the code:
  - `README.md` and `apps/api/README.md` for setup and features.
  - `apps/api/API_DOCS.md` for endpoints.

## Git

- Work on a branch (`feat/...`, `fix/...`, `docs/...`), never directly on `main`.
- Changes land through pull requests, which are squash-merged.
- Commit messages are short and imperative, with a conventional prefix such as `feat:`, `fix:` or `docs:`.
