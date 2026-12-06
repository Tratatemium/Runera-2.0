import { WindowControls } from '@runera/web';

const sheet: React.CSSProperties = {
  position: 'relative',
  width: 320,
  padding: 'var(--gap-xl)',
  paddingRight: 'var(--gap-4xl)',
  borderRadius: 'var(--border-radius-2xl)',
  background: 'var(--color-accent-1)',
  color: 'var(--color-secondary)',
};

export const Close = () => (
  <div style={sheet}>
    <WindowControls variant="close" aria-label="Close day details" />
    <h3 style={{ margin: 0 }}>Running Day</h3>
    <p style={{ margin: 'var(--gap-xs) 0 0', fontSize: 'var(--font-size-body-sm)' }}>Saturday, 5 December</p>
  </div>
);

export const Minimize = () => (
  <div style={sheet}>
    <WindowControls variant="minimize" aria-label="Minimize day details" />
    <h3 style={{ margin: 0 }}>Running Day</h3>
    <p style={{ margin: 'var(--gap-xs) 0 0', fontSize: 'var(--font-size-body-sm)' }}>2 runs · 13.2 km</p>
  </div>
);
