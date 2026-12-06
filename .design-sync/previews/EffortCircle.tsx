import { EffortCircle } from '@runera/web';

// perceivedEffort is on the app's 1–10 scale (the run form's range input).
export const Scale = () => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
    <EffortCircle perceivedEffort={2} />
    <EffortCircle perceivedEffort={5} />
    <EffortCircle perceivedEffort={7} />
    <EffortCircle perceivedEffort={9} />
  </div>
);

export const Easy = () => <EffortCircle perceivedEffort={3} />;

export const Hard = () => <EffortCircle perceivedEffort={10} />;

export const NotRecorded = () => <EffortCircle />;
