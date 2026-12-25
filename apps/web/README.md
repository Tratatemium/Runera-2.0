# Runera Web

Frontend app for tracking and managing runs. Built with Next.js and React.

Live: https://runera.vercel.app/

## Core Features

- Authentication flow (sign up, log in, protected user routes)
- Personal dashboard and user info page
- Run tracking: create, view, edit, and delete runs
- Run form with pace preview, weather tags, effort level, and notes
- Profile editing (name, date of birth, height, weight)

## Tech Stack

- **Framework**: Next.js 16
- **UI**: React 19
- **Language**: TypeScript
- **Shared types**: `@runera/shared` workspace package

## Setup

> Run all commands from the monorepo root. The [root README](../../README.md) covers the full setup, including the API.

1. Install dependencies (from monorepo root):
   ```bash
   pnpm install
   ```
2. Create a `.env.local` file in `apps/web/`:
   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api/v1
   ```
3. Start the dev server:
   ```bash
   pnpm dev:web
   ```

## Scripts

Run from the repo root:

- `pnpm dev:web`: start the development server (http://localhost:3000)
- `pnpm --filter @runera/web lint`: run ESLint
- `pnpm --filter @runera/web build`: build for production (can fail at random; see [Known issues](../../docs/ARCHITECTURE.md#known-issues))
