<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md (apps/web)

Web-specific instructions. Shared guidance (monorepo, shared types, git) is in the [root AGENTS.md](../../AGENTS.md). Leave the generated Next.js block above as it is.

## Commands

From the repo root:

```bash
pnpm dev:web                       # next dev on http://localhost:3000
pnpm --filter @runera/web lint     # ESLint (next core-web-vitals + typescript)
pnpm --filter @runera/web build    # next build, which includes the type check
```

Run these from the repo root. `pnpm` can fail inside `apps/web/` because of the nested `pnpm-workspace.yaml`.

## Checks before finishing

There is no web test suite. Before finishing:

- `pnpm --filter @runera/web lint` passes.
- `pnpm --filter @runera/web build` succeeds. It includes the type check. For the random Google Fonts failure, see the [root AGENTS.md](../../AGENTS.md#validate-your-change).
- For UI changes, check the page in the browser against a running API.

## Environment

`apps/web/.env.local`:

- `NEXT_PUBLIC_API_BASE_URL` is required. `config/appConfig.ts` throws without it. Use a local API (`http://localhost:<PORT>/api/v1`). The deployed API returned errors when checked on 2026-12-25.
- `NEXT_PUBLIC_GEMINI_API_KEY` enables the training program page.

Keep the dev server on port 3000. The API's CORS only allows that local origin.

## Conventions (`src/`)

- **Imports.** Use the `@/` alias for `src/*` and `@runera/shared` for types shared with the API.
- **Routing.** Pages use the App Router in `app/`. Everything under `app/user/*` is wrapped in `RequireAuth` by `app/user/layout.tsx`.
- **Components.** Each lives in `components/<area>/<Name>/<Name>.tsx` with a sibling `<Name>.module.css`, and is re-exported from that area's `index.ts` barrel. Use the existing primitives in `components/ui` (Button, Card, Panel, Dialog, FormField and so on) before adding new ones.
- **Styling.** CSS Modules plus the design tokens in `styles/variables.css`. No Tailwind or CSS-in-JS. Follow the [design system guide](../../docs/DESIGN_SYSTEM.md). [DESIGN.md](DESIGN.md) is the original design brief and is partly out of date.
- **Data access.**
  - All HTTP goes through `api/client.ts` (`apiRequest`, which sends cookies), with the per-area wrappers in `api/*.api.ts`.
  - Endpoint paths live in `config/apiConfig.ts`. Don't hardcode URLs.
  - Server state lives in `context/` (Auth, Runs, Dialog) and is read through the hooks in `hooks/`.
- **Forms.** Use `useFormState` / `useFormHandlers` (`hooks/form/`) and the field definitions in `config/inputFields.ts`.
- **Charts and dates.** Use Recharts for charts and react-day-picker for the calendar.

## Gotchas

- `NEXT_PUBLIC_GEMINI_API_KEY` is bundled into client code, because `components/program/Program.tsx` calls Gemini from the browser. Don't add other secrets with the `NEXT_PUBLIC_` prefix.
- `next dev` re-adds the Next.js block at the top of this file if it's removed or changed.
