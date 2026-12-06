import { SplitsChart, Panel, sampleRuns } from '@runera/web';

const OnAccent = ({ children }: { children: React.ReactNode }) => (
  <Panel variant="gradientAccent" style={{ maxWidth: 820 }}>
    <Panel variant="onAccent">{children}</Panel>
  </Panel>
);

export const Base8k = () => (
  <OnAccent>
    <SplitsChart run={sampleRuns[0]} />
  </OnAccent>
);

export const Tempo5k = () => (
  <OnAccent>
    <SplitsChart run={sampleRuns[4]} />
  </OnAccent>
);

// Recovery jog: slower splits around 6:36 /km. Runs over ~9 km need more than the
// capture width (80px per split), so the longer runs are left out here.
export const Recovery5k = () => (
  <OnAccent>
    <SplitsChart run={sampleRuns[2]} />
  </OnAccent>
);
