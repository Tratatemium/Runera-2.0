import { StatsPanel } from '@runera/web';

export const Stats = () => (
  <div style={{ maxWidth: 760 }}>
    <StatsPanel type="stats" />
  </div>
);

export const Records = () => (
  <div style={{ maxWidth: 760 }}>
    <StatsPanel type="records" />
  </div>
);

export const ShortStats = () => (
  <div style={{ maxWidth: 760 }}>
    <StatsPanel type="shortStats" />
  </div>
);
