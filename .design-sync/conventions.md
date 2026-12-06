# Building with Runera

Runera is a running-tracker design system: a deep pine-teal accent, cream (`cornsilk`) surfaces, the Outfit typeface for text and Barlow Condensed for display numbers. All components are on `window.Runera`.

## Always wrap in `RuneraRoot`

Every Runera design must render inside `<RuneraRoot>`. Components read the router, the signed-in user, the runs store and the dialog system from it. Without it, Header, UserMenu, RunItem, RunActions, Calendar, StatsPanel, DayDetails and RunFormPage throw or render empty.

```jsx
const { RuneraRoot, sampleRuns, sampleUser } = window.Runera;

<RuneraRoot pathname="/dashboard">   {/* optional: user={null} for signed out, runs={[...]}, search="date=2026-12-01" */}
  <App />
</RuneraRoot>
```

`sampleUser` (with all-time, year and week stats and records) and `sampleRuns` (six runs of different types) are the defaults. Pass your own `runs` in the same shape (see `components/index.d.ts`). `perceivedEffort` is on a **1–10** scale.

## Styling: CSS custom properties, no utility classes

Components carry their own CSS-module styles. There are no utility classes to use. For your own layout glue, use inline styles or your own CSS with these tokens. Never hard-code colours or spacing.

| Family | Tokens |
|---|---|
| Colour | `--color-primary` (ink), `--color-secondary` (cream text on dark), `--color-accent-1` … `--color-accent-5`, `--success-color`, `--error-color`, `--warning-color` |
| Run types | `--run-type-base`, `--run-type-recovery`, `--run-type-tempo`, `--run-type-long-run`, `--run-type-interval`, `--run-type-race` |
| Backgrounds | `--gradient-1` (the app's page background), `--accent-mix-1` … `--accent-mix-3` |
| Spacing | `--gap-xs`, `--gap-sm`, `--gap-md`, `--gap-lg`, `--gap-lg-plus`, `--gap-xl`, `--gap-2xl`, `--gap-3xl`, `--gap-4xl` |
| Radius | `--border-radius-sm`, `-md`, `-lg`, `-xl`, `-2xl`, `-full` |
| Type | `--font-primary`, `--font-secondary`; `--font-size-body-xs` … `--font-size-display-lg`; `--font-weight-regular`, `-medium`, `-semibold`, `-bold` |

Surfaces have to match their background:
- Light variants (`Panel` light, frosted, frostedWarm, opaqueAccent, frostedAccent, gradient3to1; `Card` light) sit on `var(--gradient-1)`.
- `Panel`/`Card` `onAccent` and `Panel` `cloudy` sit on `var(--color-accent-1)`.
- `Panel` `accent`/`gradientAccent` need `color: var(--color-secondary)`.
- `Button` `transparent` and `UserMenu` belong on dark/accent surfaces. `transparentAccent` belongs on light ones.

Icons: `window.Runera.icons` exposes the app's icon set (`icons.general.*`, `icons.running.*`, `icons.weather.*`, `icons.runType.*`, `icons.records.*`). Pass one as `Card`'s `icon` prop, or as `Button` children.

## Where the truth lives

- `components/index.d.ts`: every component's props.
- `components/<Name>/README.md`: usage and examples for each component.
- `tokens.css` / `tokens.json`: every token with its value.
- `components/bundle.css`: the compiled component styles.

## Example

```jsx
const { RuneraRoot, Panel, Card, Button, RunItem, sampleRuns, icons } = window.Runera;

<RuneraRoot>
  <main style={{ minHeight: '100vh', background: 'var(--gradient-1)', padding: 'var(--gap-xl)',
                 display: 'grid', gap: 'var(--gap-lg)', fontFamily: 'var(--font-primary)' }}>
    <Panel variant="frosted">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--gap-md)' }}>
        <Card cardLabel="Total runs" cardValue="142" decorVariant={0} />
        <Card cardLabel="Longest run" cardValue="18.5" cardUnit="km" icon={icons.records.distance} decorVariant={4} />
        <Card cardLabel="Average pace" cardValue="5:30" cardUnit="min/km" decorVariant={3} />
      </div>
    </Panel>
    <RunItem run={sampleRuns[0]} variant="full" loading="idle" loadingRunId={null}
             onDelete={async () => {}} isEntering={false} />
    <Button variant="primary" buttonText="Log a run" />
  </main>
</RuneraRoot>
```
