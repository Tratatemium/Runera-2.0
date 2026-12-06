import { Card, icons } from '@runera/web';

const grid = (cols: number, width: number): React.CSSProperties => ({
  display: 'grid',
  gridTemplateColumns: `repeat(${cols}, 1fr)`,
  gap: 'var(--gap-md)',
  width,
});

export const Stats = () => (
  <div style={grid(2, 520)}>
    <Card cardLabel="Total runs" cardValue="142" decorVariant={0} />
    <Card cardLabel="Total distance" cardValue="1384" cardUnit="km" decorVariant={1} />
    <Card cardLabel="Total time" cardValue="138h 30m" type="duration" decorVariant={2} />
    <Card cardLabel="Average pace" cardValue="5:30" cardUnit="min/km" decorVariant={3} />
  </div>
);

export const Records = () => (
  <div style={grid(1, 360)}>
    <Card cardLabel="Longest distance" cardValue="18.5" cardUnit="km" cardDate="29 Nov 2026" icon={icons.records.distance} decorVariant={4} />
    <Card cardLabel="Longest duration" cardValue="1h 47m" type="duration" cardDate="29 Nov 2026" icon={icons.records.time} decorVariant={5} />
    <Card cardLabel="Best 5k" cardValue="4:48" cardUnit="min/km" cardDate="26 Nov 2026" icon={icons.records.number5} decorVariant={6} />
  </div>
);

export const OnAccent = () => (
  <div style={{ ...grid(3, 600), padding: 'var(--gap-xl)', borderRadius: 'var(--border-radius-2xl)', background: 'var(--color-accent-1)' }}>
    <Card variant="onAccent" cardLabel="Distance" cardValue="8.2" cardUnit="km" />
    <Card variant="onAccent" cardLabel="Duration" cardValue="45m 30s" type="duration" />
    <Card variant="onAccent" cardLabel="Pace" cardValue="5:33" cardUnit="/km" />
  </div>
);

export const UserPreferences = () => (
  <div style={{ ...grid(3, 480), padding: 'var(--gap-lg)', borderRadius: 'var(--border-radius-2xl)', background: 'color-mix(in srgb, var(--color-accent-1) 25%, var(--color-secondary))' }}>
    <Card variant="userPref" cardLabel="Runs / week" cardValue="4" />
    <Card variant="userPref" cardLabel="Long run day" cardValue="sunday" />
    <Card variant="userPref" cardLabel="Max run" cardValue="90" cardUnit="min" />
  </div>
);
