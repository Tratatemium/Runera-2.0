# AGENTS.md

Instructions for AI coding agents. Each app has its own file with more specific rules. Read the one for the app you're changing:

- [apps/api/AGENTS.md](apps/api/AGENTS.md)
- [apps/web/AGENTS.md](apps/web/AGENTS.md): includes a warning about breaking changes in this Next.js version

## Repo map

| Path | Contents |
| --- | --- |
| `apps/api/src/` | Express 5 API: `routers`, `middleware`, `controllers`, `services`, `repositories`, `models` |
| `apps/api/test/` | Jest and Supertest suites, fixtures and helpers |
| `apps/web/src/app/` | Next.js 16 App Router pages. Everything in `user/` requires login. |
| `apps/web/src/components/` | `ui` (shared components), `runs`, `user`, `auth`, `layout`, `program`, `icons` |
| `apps/web/src/{context,hooks,api}/` | Client state, actions, HTTP calls |
| `apps/web/src/styles/variables.css` | Design tokens |
| `packages/shared/` | `@runera/shared`: types used by both apps |
| `.design-sync/` | Setup for the published design system |
| `docs/` | Architecture and design system guides |

Ignore generated folders: `ds-bundle/`, `.ds-sync/`, `dist/`, `.next/`.

## Read before you start

- Data flow, state or endpoints: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- Any UI change: [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)
- Something looks broken: check [Known issues](docs/ARCHITECTURE.md#known-issues) first
- Setup and env files: [README.md](README.md#set-up)

## Commands

Run everything from the repo root with pnpm 11, never npm or yarn. Don't run `pnpm` inside `apps/web`: its nested workspace file can make the command fail.

```bash
pnpm install
pnpm dev                                     # API and web app
pnpm test:api                                # needs TOKEN_KEY, set in apps/api/.env or the shell
pnpm --filter @runera/web lint
pnpm --filter @runera/web exec tsc --noEmit  # web type check
pnpm --filter @runera/api build              # API type check, writes dist/
```

## Validate your change

| Changed | Run |
| --- | --- |
| API | `pnpm test:api` and the API build |
| Web | Lint, type check, and a check of the page in a browser with the API running |
| `packages/shared` | All of the above |
| Docs only | Check links and commands |

There are no web tests. As of 2026-12-25, every check passes. Lint reports 22 warnings; don't add to them. The web build sometimes fails with `next/font/google queries have exactly one entry`; delete `apps/web/.next` and run it again. If a check fails, report whether the failure was there before your change. The web type check needs files that `pnpm dev` generates, so start the dev server once after a fresh clone.

## Conventions

- **Shared types first.** When a request or response changes, update `packages/shared`, then the API, then the web app, in one branch. Export new types from `packages/shared/index.ts`. Don't use the old copies in `apps/web/src/types/`.
- **Relative imports** in `apps/api` and type imports in `packages/shared` use the `.js` extension. Value exports in `packages/shared/index.ts` need `.ts`, because Turbopack can't resolve `.js` to a `.ts` file.
- **Shared values.** The API may import only types from `@runera/shared`. The package isn't compiled, so importing a value breaks the compiled API.
- **Reuse** existing components and tokens before adding new ones.
- **Dates.** The API stores UTC. Convert deliberately when showing or editing local time.
- **Secrets.** Never commit env files or print their values. Anything named `NEXT_PUBLIC_` is visible to users.
- **Docs.** Update the matching doc with the code: endpoints in `apps/api/API_DOCS.md`, structure and known issues in `docs/ARCHITECTURE.md`, components and tokens in `docs/DESIGN_SYSTEM.md`.

## Git

- Work on a branch (`feat/...`, `fix/...`, `docs/...`), never directly on `main`.
- Changes land through squash-merged pull requests.
- Use short, imperative commit messages with a prefix, such as `fix: keep run start time on edit`.
