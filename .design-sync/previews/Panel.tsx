import { Panel, ButtonLink, icons } from '@runera/web';

const Plus = icons.general.plus;
const Calendar = icons.general.calendar;

const page: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 'var(--gap-lg)',
  alignItems: 'flex-start',
  padding: 'var(--gap-xl)',
  borderRadius: 'var(--border-radius-2xl)',
  background: 'var(--gradient-1)',
};
const accentPage: React.CSSProperties = { ...page, background: 'var(--color-accent-1)', color: 'var(--color-secondary)' };
const h: React.CSSProperties = { margin: 0, fontSize: 'var(--font-size-heading-sm)' };
const p: React.CSSProperties = { margin: 'var(--gap-xs) 0 0', fontSize: 'var(--font-size-body-sm)' };

export const LightSurfaces = () => (
  <div style={page}>
    <Panel variant="light"><h3 style={h}>Light</h3><p style={p}>Weekly summary</p></Panel>
    <Panel variant="frosted"><h3 style={h}>Frosted</h3><p style={p}>Edit profile form</p></Panel>
    <Panel variant="frostedWarm"><h3 style={h}>Frosted warm</h3><p style={p}>Log a run form</p></Panel>
    <Panel variant="opaqueAccent"><h3 style={h}>Opaque accent</h3><p style={p}>Page shell</p></Panel>
  </div>
);

export const AccentSurfaces = () => (
  <div style={page}>
    <Panel variant="accent" style={{ color: 'var(--color-secondary)' }}><h3 style={h}>Accent</h3><p style={p}>Profile card</p></Panel>
    <Panel variant="frostedAccent"><h3 style={h}>Frosted accent</h3><p style={p}>Training preferences</p></Panel>
    <Panel variant="gradientAccent" style={{ color: 'var(--color-secondary)' }}><h3 style={h}>Gradient accent</h3><p style={p}>Highlight</p></Panel>
    <Panel variant="gradient3to1"><h3 style={h}>Gradient 3 to 1</h3><p style={p}>Feature tile</p></Panel>
  </div>
);

export const OnAccent = () => (
  <div style={accentPage}>
    <Panel variant="onAccent"><h3 style={h}>Pace</h3><p style={p}>5:33 min/km, 8 s faster than average</p></Panel>
    <Panel variant="cloudy"><h3 style={h}>Cloudy</h3><p style={p}>Overlay on dark</p></Panel>
  </div>
);

export const Dashboard = () => (
  <div style={page}>
    <Panel variant="opaqueAccent" style={{ gap: 'var(--gap-lg)', width: 520 }}>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ margin: 0 }}>Welcome back, alexruns!</h2>
        <p style={p}>Here is a snapshot of your running journey.</p>
      </div>
      <Panel variant="frostedAccent" style={{ gap: 'var(--gap-md)' }}>
        <h3 style={h}>Ready to run?</h3>
        <div style={{ display: 'flex', gap: 'var(--gap-md)' }}>
          <ButtonLink linkDirection="/user/runs/new" linkText="Log a Run" variant="primary"><Plus /></ButtonLink>
          <ButtonLink linkDirection="/user/training-program" linkText="Plan Training" variant="tertiary"><Calendar /></ButtonLink>
        </div>
      </Panel>
    </Panel>
  </div>
);

export const TrainingPlanner = () => (
  <div style={page}>
    <Panel variant="accent" style={{ gap: 'var(--gap-md)', color: 'var(--color-secondary)', maxWidth: 420, alignItems: 'flex-start' }}>
      <h2 style={{ margin: 0 }}>★ Training Planner</h2>
      <h3 style={h}>Build your next race plan.</h3>
      <p style={{ ...p, margin: 0 }}>Set a goal race, pick a date, and get a structured week-by-week schedule tailored to your current fitness.</p>
      <ButtonLink linkDirection="/user/training-program" linkText="Start Planning →" variant="tertiary" />
    </Panel>
  </div>
);
