# design-sync notes: Runera

Repo-specific facts for the next sync. Read before running anything.

## How this repo is built for the sync

- No Storybook and no library build: the components live inside the Next.js app (`apps/web`). The bundle entry is the hand-written `.design-sync/src/entry.ts` (`cfg.entry`), which names every exported component. **A new component in `apps/web/src/components` must be added to `entry.ts` AND `componentSrcMap` AND `dtsPropsFor`, or it won't ship.**
- Because `cfg.entry` lives in `.design-sync/src/`, the converter's package dir is the repo root (the nearest named `package.json`). `srcDir`/`componentSrcMap` paths are therefore repo-root-relative.
- Do not set `cfg.tsconfig`. The converter's tsconfig-paths plugin (a) breaks on `apps/web/tsconfig.json` (its comment-stripper eats `"**/*.ts"` globs) and (b) resolves `@/components/ui` to the directory instead of `index.ts`. With no `cfg.tsconfig`, esbuild's own per-file tsconfig discovery resolves `@/` correctly: `apps/web/tsconfig.json` for app files, `.design-sync/tsconfig.json` for the files in `.design-sync/src/`.
- `.design-sync/src/process-shim.ts` must stay the first import of `entry.ts`: `apps/web/src/config/appConfig.ts` reads `process.env.NEXT_PUBLIC_API_BASE_URL` at module load and throws if missing. The shim sets a placeholder `https://api.runera.invalid` (never resolves; no secret).
- Fonts: the app loads Outfit and Barlow Condensed via `next/font/google`, which sets `--font-outfit` / `--font-barlow`. `.design-sync/src/fonts.css` (imported first in `entry.ts`, so its Google Fonts `@import` lands at the top of `_ds_bundle.css`) loads the same families and defines those variables. Poppins/Roboto are loaded by the app but unused by components.
- Prop types: no `.d.ts` exists, so every `<Name>Props` comes from `cfg.dtsPropsFor`, hand-copied from the component sources (Run inlined as a structural type). **They drift when a component's props change: diff them against the sources on every re-sync.** The `[DTS_REACT]` warning in the build log is expected (no `.d.ts` tree to parse) and harmless because `dtsPropsFor` covers every component with props.
- Groups come from stub docs in `.design-sync/groups/<Group>.md`, mapped per component in `cfg.docsMap`. Caveat: the converter applies a doc's `category` only when the source path gives no group. A component whose parent folder name differs from its own takes the folder name instead. So ButtonLink and WindowControls show as "button" (`ui/Button/`), Calendar and StatsPanel as "user", DayDetails as "calendar", ConfirmDialog as "dialog". Changing that needs a `lib/source-kit.mjs` fork; it was accepted as cosmetic.
- `.design-sync/conventions.md` is the README header for the design agent (`cfg.readmeHeader`). It is hand-written: on a re-sync, check its names against the build, never rewrite it.
- Publishing: the bundle (~1.9 MB) and React 19 (~1.1 MB) are too big to read in one pass. Reading them in parallel line-range chunks with subagents worked. Two NoRuns/NoPlans SVG path lines (~45–49K chars) are too long for Read; check them as path-only data with a regex.
- Left out on purpose: Program (calls Gemini with a client-side `NEXT_PUBLIC_GEMINI_API_KEY`), Providers, RequireAuth, ScrollToTop, CalendarDayButton (internal), Spinner.

## RuneraRoot (cfg.provider)

`.design-sync/src/RuneraRoot.tsx` wraps every preview, and every design needs it too:
- Next router contexts (`AppRouterContext` with an inert router, `PathnameContext`, `SearchParamsContext`) from `next/dist/shared/lib/*.shared-runtime`, so `useRouter`, `usePathname`, `useSearchParams` and `next/link` work outside Next.
- The app's real `<Providers>` (Auth, Runs, Dialog), seeded with `sampleUser` and `sampleRuns` (props `user`, `runs`, `pathname`, `search`). Children render only after seeding.
- `sampleRuns` dates are relative to "now", but the capture harness freezes the clock (dates show as May 2024 in sheets). That's expected.
- Also exported from the bundle: `icons` (the app's react-icons set: `icons.general.*`, `icons.running.*`, `icons.weather.*`, `icons.runType.*`, `icons.records.*`).

## Preview learnings

- Button `transparent` is for dark/accent surfaces (secondary-coloured text); `transparentAccent` is for light surfaces (accent text). Wrapping divs that carry a background should be `inline-flex`, or the background spans the full cell.
- RunItem cards are about 290px wide by their own CSS. Keep list cells to two items or they clip at the capture viewport height.
- Effort scale: the app scores `perceivedEffort` 1–10 (`apps/web/src/config/inputFields.ts`), and EffortCircle passes `perceivedEffort * 10` to CircleProgress. Sample data and `dtsPropsFor` use 1–10; a 0–100 value prints "50" etc. in the ring.
- WindowControls is `position: absolute` top-right: give it a `position: relative` parent (a dialog-like sheet).
- Surfaces: light Panel/Card variants (light, frosted, frostedWarm, opaqueAccent, frostedAccent, gradient*) sit on the body background `var(--gradient-1)`; `onAccent` and `cloudy` sit on `var(--color-accent-1)`; Panel `accent`/`gradientAccent` need `color: var(--color-secondary)`. PaceScale and SplitsChart sit on Panel `onAccent` inside Panel `gradientAccent`, as in the app. UserMenu text is light, so it needs an accent-1 surface (its Open cell clicks the button in a useEffect).
- FormRadio previews: `useState` with `formState = { [name]: { value, error } }` and no-op onBlur/onFocus. Names without an icon set (gender, runningExperience) render as the text-only `profile` variant.
- Fixed overlays (Dialog, ConfirmDialog): wrap in a frame with `transform: translateZ(0)`, explicit height and `overflow: hidden`, so `position: fixed` is contained by the cell.
- Dates in DayDetails/Calendar previews derive from `new Date(sampleRuns[0].startTime)`; the frozen clock puts "today" on 15 May 2024. Empty day = the day before. Empty calendar = nested `<RuneraRoot runs={[]}>`. Footer's year follows the frozen clock (2024).
- AuthCard needs a centring flex wrapper (it stretches otherwise). The Signup cell trims the base font to 12.5px (`compact` in the preview) to fit the cell.
- StatsPanel has `viewport: 1100x800` so the desktop grid (above the 920px media query) shows.
- RunItemFull and RunFormPage are page-sized and the sheet crops them at the viewport height; that is expected.
- SplitsChart generates splits with `Math.random` on every mount, so its bars differ between captures. Its chart is 80px per split in a centred flex box, so runs over ~9 km overflow both sides and clip: previews use runs of 9 km or less.
- Write preview files with the Write tool, not a bash heredoc (quotes and non-ASCII trip Git Bash). Python is not installed on this machine; use node for scripted edits.
- The browser render check uses playwright 1.64.1 (it matches the cached chromium-1248 in `%LOCALAPPDATA%\ms-playwright`), installed into `.ds-sync/`.

## Known render warns

Source-level gaps, not preview faults (left for the component owner):
- `WindowControls variant="minimize"` has no `.minimize` rule in WindowControls.module.css, so it renders as a bare icon. Unused in the app.
- `Panel variant="cloudyWarm"` is in the prop union but has no CSS rule; left out of previews.
- `Loading`'s SVG carries a faint "LOADING.IO" watermark from the source.

## Re-sync risks

- `dtsPropsFor` is a hand copy of the prop interfaces and goes stale silently.
- `entry.ts` and `componentSrcMap` enumerate components by hand, so new components are not picked up automatically.
- RuneraRoot imports Next internals (`next/dist/shared/lib/app-router-context.shared-runtime`, `hooks-client-context.shared-runtime`). A Next upgrade can move them. The symptom is a build error or "invariant expected app router to be mounted" in every preview.
- Fonts come from Google Fonts at runtime (not shipped).
- SplitsChart is nondeterministic (Math.random), so its sheet changes on every capture; grade it by layout, not values.
