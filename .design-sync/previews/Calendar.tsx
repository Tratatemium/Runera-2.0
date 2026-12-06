import { Calendar, RuneraRoot } from '@runera/web';

export const WithRuns = () => (
  <div style={{ maxWidth: 520 }}>
    <Calendar />
  </div>
);

export const NoRunsYet = () => (
  <RuneraRoot runs={[]}>
    <div style={{ maxWidth: 520 }}>
      <Calendar />
    </div>
  </RuneraRoot>
);
