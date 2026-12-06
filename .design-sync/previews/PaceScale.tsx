import { PaceScale, Panel, sampleRuns } from '@runera/web';

// sampleUser's all-time average pace is 330 s/km (5:30 /km).
const tempo = sampleRuns[4]; // Tempo 5k, 4:48 /km: faster than average
const recovery = sampleRuns[2]; // Recovery jog, 6:36 /km: slower than average

export const ShortFaster = () => (
  <div style={{ maxWidth: 240 }}>
    <PaceScale paceSecPerKm={tempo.paceSecPerKm} variant="short" />
  </div>
);

export const ShortSlower = () => (
  <div style={{ maxWidth: 240 }}>
    <PaceScale paceSecPerKm={recovery.paceSecPerKm} variant="short" />
  </div>
);

export const StretchFaster = () => (
  <Panel variant="gradientAccent" style={{ maxWidth: 760 }}>
    <Panel variant="onAccent">
      <PaceScale paceSecPerKm={tempo.paceSecPerKm} variant="stretch" />
    </Panel>
  </Panel>
);

export const StretchSlower = () => (
  <Panel variant="gradientAccent" style={{ maxWidth: 760 }}>
    <Panel variant="onAccent">
      <PaceScale paceSecPerKm={recovery.paceSecPerKm} variant="stretch" />
    </Panel>
  </Panel>
);
