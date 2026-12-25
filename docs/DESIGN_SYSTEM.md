# Design system

How to work with Runera's components and tokens, and where the app differs from its design references. For data flow and app structure, see the [architecture guide](ARCHITECTURE.md).

Status notes were checked against commit `84826bf` on 2026-12-25.

## Sources

| Source | Use it for |
| --- | --- |
| [`apps/web/src/styles/variables.css`](../apps/web/src/styles/variables.css) | Token values. **This is the source of truth.** |
| [`apps/web/src/components/`](../apps/web/src/components) | Component behaviour, props and styles. **This is the source of truth.** |
| [Published design system](https://claude.ai/artifact/DuoFvjh5wkErjjaGDeNi1q) | Browsing previews and examples. It is generated from the code and may need access from its owner. |
| [`.design-sync/`](../.design-sync/NOTES.md) | The setup that generates the published version. |
| [`apps/web/DESIGN.md`](../apps/web/DESIGN.md) | The original product and visual intent. Parts are out of date; see [Differences](#differences-from-the-design-references). |

When they disagree, follow the code, unless the task is to bring the code in line with the design.

## Tokens

Use the semantic tokens, not the raw palette names or hex values.

| Purpose | Tokens |
| --- | --- |
| Text on light / on dark | `--color-primary` / `--color-secondary` |
| Main brand colour | `--color-accent-1` (pine teal) |
| Highlights | `--color-accent-2` (gold), `--color-accent-3` (peach), `--color-accent-4` (burnt orange), `--color-accent-5` (dark gold) |
| Status | `--success-color`, `--error-color`, `--warning-color` |
| Run types | `--run-type-base`, `-recovery`, `-tempo`, `-long-run`, `-interval`, `-race` |
| Page background | `--gradient-1` |
| Spacing | `--gap-xs` (4px), `-sm` (8), `-md` (12), `-lg` (16), `-lg-plus` (20), `-xl` (24), `-2xl` (32), `-3xl` (48), `-4xl` (64) |
| Corners | `--border-radius-sm`, `-md`, `-lg`, `-xl`, `-2xl`, `-full` |
| Fonts | `--font-primary` (Outfit, text), `--font-secondary` (Barlow Condensed, headings and labels) |
| Font sizes | `--font-size-body-xs`, `-body-sm`, `-body`, `-body-lg`, `-heading-sm`, `-heading`, `-heading-lg`, `-heading-xl`, `-display`, `-display-lg` |

There is no `--font-size-body-md` or `--font-size-heading-md`. The default sizes are `--font-size-body` and `--font-size-heading`.

For a tint, mix a token instead of adding a new colour:

```css
background: color-mix(in srgb, var(--color-accent-1) 25%, transparent);
```

## Components

Import shared components from the area's `index.ts`, for example `import { Button, Panel } from "@/components/ui"`.

| Component | Use it for |
| --- | --- |
| `Button`, `ButtonLink` | Actions and navigation. Set `goBack` on `ButtonLink` to go back in history. |
| `Panel` | Page shells and sections |
| `Card` | A single statistic or value |
| `FormField` | Text, number, date, password, range and textarea inputs |
| `FormRadio` | A choice from a set: `withIcon` for run type and weather, `profile` for text options |
| `Dialog` | Don't render it directly. Open dialogs with `useDialogContext()`. |
| `CircleProgress`, `Loading`, `Logo`, `WindowControls` | Progress ring, page loading state, brand mark, dialog close button |

Run components (`RunItem`, `RunItemFull`, `PaceScale`, `SplitsChart` and others) are in `components/runs`. `StatsPanel` and `Calendar` are in `components/user`. Icons come from the `icons` map in `components/icons/icons.tsx`.

### Choose a button

| Variant | Use |
| --- | --- |
| `primary` | The main action |
| `secondary` | Cancel or an alternative action |
| `tertiary` | A promoted action, such as planning training |
| `transparent` | On dark surfaces, such as the header |
| `transparentAccent` | On light surfaces |
| `toggle` | Filters, with `active` (`Button` only) |

### Choose a panel

| Variant | Used in the app for | Text colour |
| --- | --- | --- |
| `opaqueAccent` | Outer page shell | Default |
| `frostedAccent` | Sections inside a page shell | Default |
| `frosted`, `frostedWarm` | Profile forms, run form | Default |
| `accent`, `gradientAccent` | Dark feature panels, run cards | Set `color: var(--color-secondary)` |
| `onAccent` | Sections inside a dark panel | Inherited from the dark panel |

`light`, `cloudy` and `gradient3to1` are styled but unused. `cloudyWarm` is accepted by the type but has no styles, so don't use it.

## Add or change a component

1. Check whether an existing component or variant already covers it.
2. Create `components/<area>/<Name>/<Name>.tsx` with `<Name>.module.css` beside it, and export it from the area's `index.ts`.
3. Use tokens for colour, spacing, corners and type.
4. Keep the visible focus outline from `global.css`, label icon-only buttons, and check contrast.
5. Check the page at desktop and phone widths. Existing styles start from desktop and adapt with `max-width` media queries.
6. Update the published design system setup:
   - New component: add it to `.design-sync/src/entry.ts`, and to `componentSrcMap`, `dtsPropsFor` and `docsMap` in `.design-sync/config.json`. Add a preview in `.design-sync/previews/`.
   - Changed props: update `dtsPropsFor`. It is a manual copy and nothing warns you when it goes stale.
   - Read [NOTES.md](../.design-sync/NOTES.md) before publishing a new version.

## Differences from the design references

### App and published design system

The published base tokens match `variables.css`, and its component list matches the sync config. Differences:

- **`FormRadio`**: the published version requires `variant` and uses `withIcon` for run type and weather. The run form omits it, which breaks the type check. It looks the same because `withIcon` has no styles yet.
- **Hand-built controls**: the published guide says to use the provided components. These don't:
  - `edit-running-profile`: all inputs, choices and the "Flexible" toggle
  - `training-program`: goal, dates and the submit button
  - `StatsPanel`: the period switch
  - Runs page: the sort menu, for which there is no shared select component
- **Hard-coded colours**: the guide says never to use them, but the app has them in `Panel`, `Card`, `Footer`, `SplitsChart`, `UserMenu`, `PaceScale`, `icons.tsx`, `getScaleColor`, and the home and profile pages.
- **Undefined tokens**: `--font-size-body-md` (profile page) and `--font-size-heading-md` (`RunItemFull`) don't exist, so those font sizes have no effect.
- **Not included in the published version**: `Program`, `RequireAuth`, `Providers`, `ScrollToTop`, `CalendarDayButton` and `Spinner`. This is intentional.
- **Heading styles**: the published type samples show headings in Outfit at regular weight. The app uses Barlow Condensed, and asks for bold although only weight 600 is loaded.

### App and `DESIGN.md`

The core palette, status colours, and primary and secondary button colours still match. The rest has moved on:

| `DESIGN.md` | App today |
| --- | --- |
| Mobile-first | Desktop styles with `max-width` overrides |
| Navigation collapses to a hamburger menu | No mobile menu. At 375px the header is about 705px wide and the page scrolls sideways. |
| Dashboard shows weekly distance and recent runs | Shows stats by period, training planner, calendar and records |
| Search runs, and filter by week, month or year | Filter by run type, and sort by date, distance or pace |
| Route map on runs | Not implemented |
| Splits per kilometre | Shown, but with random placeholder numbers |
| "No runs recorded yet" with an add button | No empty state on the runs page |
| Danger button in error red | No danger variant. The delete dialog uses `primary` for "No" and `secondary` for "Yes". |
| Success message and skeleton loaders | Neither exists. Page loading uses an animated gear. |
| Pine teal login page with a cornsilk card | Photo background, pine teal card, cornsilk form |
| Quick-add button for mobile | Shown on the runs page only, at all sizes |
| Contrast of at least 4.5:1 | Button hover and active states are 1.97:1, and the `tertiary` button is 3.79:1 |

`DESIGN.md` also doesn't cover the newer accent colours, run-type colours, panel variants or the `tertiary`, `transparent` and `toggle` buttons.

### Unclear

- **Which design is intended** where `DESIGN.md` and the app differ. No document records these decisions.
- **The Figma link** at the end of `DESIGN.md` responds, but its content wasn't reviewed.
- **`WindowControls` `minimize`**: the variant exists without styles and isn't used.
- **`Loading`** still contains a faint "LOADING.IO" watermark. Whether its licence requires this is unknown.
