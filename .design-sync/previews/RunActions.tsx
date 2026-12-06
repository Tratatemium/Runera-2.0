import { useState } from 'react';
import { RunActions, sampleRuns } from '@runera/web';

const noDelete = async () => {};

function Actions({ layout, deleting = false, runIndex = 0 }: { layout: 'vertical' | 'horizontal'; deleting?: boolean; runIndex?: number }) {
  const run = sampleRuns[runIndex];
  const [isRemoving, setIsRemoving] = useState(false);
  return (
    <RunActions
      run={run}
      layout={layout}
      loading={deleting ? 'deletingRun' : 'idle'}
      loadingRunId={deleting ? run.runId : null}
      onDelete={noDelete}
      isRemoving={isRemoving}
      setIsRemoving={setIsRemoving}
    />
  );
}

export const Horizontal = () => <Actions layout="horizontal" />;

export const Vertical = () => (
  <div style={{ display: 'inline-flex' }}>
    <Actions layout="vertical" runIndex={1} />
  </div>
);

export const Deleting = () => <Actions layout="horizontal" deleting runIndex={2} />;

export const OnAccent = () => (
  <div style={{ display: 'inline-flex', padding: 16, borderRadius: 16, background: 'var(--color-accent-1)' }}>
    <Actions layout="horizontal" runIndex={3} />
  </div>
);
