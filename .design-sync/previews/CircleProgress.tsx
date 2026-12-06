import { CircleProgress } from '@runera/web';

const row: React.CSSProperties = { display: 'flex', gap: 'var(--gap-xl)', alignItems: 'center', fontWeight: 600 };

export const EffortScale = () => (
  <div style={row}>
    <CircleProgress radius={25} percentage={20} showNumber="decimal" />
    <CircleProgress radius={25} percentage={50} showNumber="decimal" />
    <CircleProgress radius={25} percentage={70} showNumber="decimal" />
    <CircleProgress radius={25} percentage={95} showNumber="decimal" />
  </div>
);

export const Percentage = () => (
  <div style={row}>
    <CircleProgress radius={40} percentage={35} showNumber="percentage" />
    <CircleProgress radius={40} percentage={80} showNumber="percentage" />
  </div>
);

export const RingOnly = () => (
  <div style={row}>
    <CircleProgress radius={16} percentage={25} />
    <CircleProgress radius={24} percentage={60} />
    <CircleProgress radius={32} percentage={100} />
  </div>
);
