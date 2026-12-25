# Architecture

How Runera is put together, how the main flows run, and what is known to be broken or unfinished. For setup, see the [README](../README.md). For UI work, see the [design system guide](DESIGN_SYSTEM.md).

Status notes were checked against commit `84826bf` on 2026-12-25 and updated for the fixes merged in `2701f67`. Remove an entry from [Known issues](#known-issues) when you fix it.

## Overview

```
Browser
  └─ apps/web (Next.js 16, almost entirely client components)
       ├─ fetch with cookies ──► apps/api (Express 5) ──► MongoDB (Mongoose)
       └─ @google/genai ───────► Google Gemini (training program only)

packages/shared: TypeScript types used by both apps
```

- The web app has no server-side data fetching, server actions or route handlers. All data is loaded in the browser after the page mounts.
- The API is the only thing that talks to MongoDB.
- The training program calls Gemini directly from the browser and does not go through the API.

## Where to look

| To change | Start at |
| --- | --- |
| A page or route | `apps/web/src/app/` |
| A UI component | `apps/web/src/components/` and the [design system guide](DESIGN_SYSTEM.md) |
| Form fields, validation, normalizing | `apps/web/src/config/inputFields.ts`, `validation/`, `utils/normalize.utils.ts` |
| Client state | `apps/web/src/context/` |
| Actions (log in, save a run) | `apps/web/src/hooks/` |
| HTTP calls and endpoint paths | `apps/web/src/api/`, `apps/web/src/config/apiConfig.ts` |
| Request and response types | `packages/shared/types/` |
| An endpoint | `apps/api/src/routers/`, then follow the layers below |
| Stats and records | `getUserStats` in `apps/api/src/repositories/users.repository.ts` |

## Web app

### State

`components/layout/Providers` nests three contexts around every page:

| Context | Holds | Notes |
| --- | --- | --- |
| `AuthContext` | `user`: account, profile, running preferences, health, stats, role | `null` when signed out. Listens for the `unauthorized` window event, shows an alert and signs the user out. |
| `RunsContext` | `runs`: a map of `runId` to `Run`, plus `isHydratingRuns` | `undefined` until loaded. Exposed as `undefined` when there is no user. |
| `DialogContext` | The one open dialog | Opens the confirm dialog and the calendar day details. |

State lives in memory only. The session itself is the API's HTTP-only cookie, so after a page reload `RequireAuth` rebuilds everything from the API.

Contexts only store data. The hooks (`useAuth`, `useUser`, `useRuns`) call the API, normalize the response, update the context, and navigate.

### API client

`api/client.ts` sends every request with `credentials: "include"` and returns the `data` field of the response. On an error it throws `ApiError`. A 401 that isn't a login error also fires the `unauthorized` event, unless the caller passes `suppressUnauthorized`.

### Forms

`config/inputFields.ts` defines each field's label, limits, validator and normalizer. `useFormState` holds values as strings, and `useFormHandlers` validates on blur and submit, then normalizes values for the request. The run, auth and profile forms use this. The running-profile and training-program forms handle their own state.

## API

A request passes through these layers:

```
router → validation → checkAuth → checkPermissions → controller → service → repository → model
```

- `src/app.ts` builds the Express app. `src/server.ts` runs it locally, and `src/index.ts` exports a handler for Vercel.
- `checkAuth` verifies the JWT from the `token` cookie, then compares its `accessTokenVersion` with the stored user. Raising the stored version revokes every older token.
- Tokens and the cookie last one hour, with no refresh.
- `error.middleware.ts` turns thrown errors into `{ error: { name, message, field? } }`.
- The database name is always `runners-app` (`src/utils/db.utils.ts`). A database name in `MONGO_URI` is ignored.

There are two collections, `User` and `Run`, linked by a string `userId`. Endpoint details are in [API_DOCS.md](../apps/api/API_DOCS.md).

## Main flows

### Sign up and log in

1. `/signup` → `useAuth.signup` → `POST /auth/signup` → redirect to `/login`. Signing up does not log the user in.
2. `/login` → `useAuth.login` → `POST /auth/login`, which sets the cookie.
3. The hook then loads `GET /users/me`, `GET /users/me/runs` and `GET /users/me/stats` in that order, and opens `/user/dashboard`.

### Open a protected page

`app/user/layout.tsx` wraps everything under `/user` in `RequireAuth`. If there is no user in memory, it calls `GET /users/me`. On success it stores the user, then loads runs and stats in the background. On failure it redirects to `/?from=<path>`. Nothing reads `from` yet.

### Log a run

1. `/user/runs/new` renders `RunFormPage`. The pace preview is calculated from the form values.
2. On submit, `getRunData` turns kilometres into metres and h/m/s into seconds.
3. `useRuns.postNewRun` → `POST /users/me/runs`.
4. The API validates the fields, then `runs.service.ts` adds `date` (start of the UTC day) and `paceSecPerKm`.
5. The response is normalized by `normalizeRun`, which replaces `date` with the local day of `startTime`, and added to `RunsContext`. Stats are fetched again, and the app opens `/user/runs`.

### View, edit and delete runs

- The list, calendar and detail pages all read from `RunsContext`. The web app never calls `GET /runs/:id`.
- Sorting and run-type filtering happen in the browser (`useRunListControls`).
- Edit: `RunFormPage` with a `runId` → `PATCH /runs/:id` → context update → stats refresh → `router.back()`.
- Delete: `RunActions` → confirm dialog → 360 ms exit animation → `DELETE /runs/:id` → context update → stats refresh.

### Stats and calendar

- `GET /users/me/stats` runs one aggregation for week, year and all-time totals, plus personal records. `StatsPanel` reads the result from `user.stats`.
- A distance record is the best average pace of any run in a range. For example, "5k" covers runs from 5 km up to 10 km.
- `Calendar` groups runs by local day and opens `DayDetails`. The open day is kept in `?date=YYYY-MM-DD`.

### Training program

1. `/user/training-program` collects a goal and dates, and adds the last 10 runs, the profile without the user's name, preferences, and health considerations.
2. `Program.tsx` shows these inputs, then sends them to Gemini from the browser with a JSON response schema and renders the parsed result. Health data is sent only if the user ticks the box, which is off by default.
3. The program is kept in component state only, so leaving the page loses it.

## Known issues

### Confirmed

These were reproduced by running the project locally.

| Issue | Where |
| --- | --- |
| **The API build fails.** Two imports in `packages/shared/index.ts` lack the `.js` extension. | `packages/shared/index.ts` lines 35 and 59 |
| **The compiled API doesn't start.** `node dist/server.js` can't load `@runera/shared`, because the package contains only TypeScript and has no entry point. Development mode isn't affected. | `packages/shared/package.json`, `validators.ts` |
| **The web build fails its type check.** `FormRadio` requires `variant`, but the run form doesn't pass it. | `RunFormPage.tsx` lines 142 and 182 |
| **A partly filled profile can't be saved.** Empty names and unselected options are sent as `""`, which the API rejects. | `app/user/edit-profile`, API `users.validation.ts` |
| **Deleting a run from its detail page opens the 404 page.** The delete itself works. | `RunItemFull.tsx` |
| **Any run can be read without logging in** by anyone who has its ID, including notes. It's unclear whether this is intended. | `GET /runs/:id` in `runs.router.ts` |
| **Updating only optional fields fails.** `PATCH /runs/:id` returns 400 unless the body includes a run type, start time, duration or distance. | `assertRequestFields` in `validators.ts` |
| **`pnpm` commands fail inside `apps/web`** after a clean install, because the nested `pnpm-workspace.yaml` makes pnpm treat the folder as its own workspace. | `apps/web/pnpm-workspace.yaml` |

### Found by reading the code

These are visible in the source but weren't reproduced.

- API errors on the run form are not shown. `RunFormPage` uses `formError` only for styling, and `useRuns` drops field errors.
- `PATCH /runs/:id` validates the body but saves the original `req.body` instead of the validated copy.
- `PATCH /users/me/running-profile` replaces `runningPreferences` and `health` as whole objects. Send the full object.
- Week and year ranges use the server's time zone, while the API's run dates use UTC days.
- Personal record cards show the API's UTC day, so a record set near midnight can show a different day than the run itself.
- `date-fns` is imported by API runtime code but listed in `devDependencies`, so a production-only install would miss it.
- Failed logins are not limited. The fields exist on the user model, but nothing updates them.

### Unfinished

- **Edit account**: the page exists, but saving is disabled. The API endpoint works, but there is no web client for it.
- **Splits**: `SplitsChart` shows random numbers and is labelled "(fake)". The API stores no split data.
- **Planned runs**: the calendar legend and the "Plans" tab are placeholders.
- **Log out everywhere**: available in the API, with no button in the web app.
- **Page metadata**: the browser title is still "Create Next App".
- **Development page**: `/icons-test` is publicly reachable.
- **Unused code**: `apps/web/src/types/` (older copies of the shared types), `useRunById`, and the `gsap`, `mime` and `jest` packages in the web app. `serverless-http` is unused in the API.

### Not confirmed

- **Deployment.** On 2026-12-25, `https://runera.vercel.app` served an older React build, not this Next.js app. At `https://runners-api-lac.vercel.app`, `/` worked, but `/health` and `/api/v1/users/me` returned 500. The Vercel project settings and logs weren't available, so the cause is unknown.
- **API deployment path.** `vercel.json` points to `/api/index.js`, but no such file is in the repo and the build writes to `dist/`. This may depend on Vercel settings. Whether the compiled API failure above also affects the deployment is unknown.
- **Training program output.** Requests were only tested with a stubbed response. Nothing was sent to Gemini.
