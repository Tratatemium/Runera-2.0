import { RunItem, sampleRuns } from '@runera/web';

const noDelete = async () => {};

export const Full = () => (
  <div style={{ maxWidth: 760 }}>
    <RunItem run={sampleRuns[0]} variant="full" loading="idle" loadingRunId={null} onDelete={noDelete} isEntering={false} />
  </div>
);

export const Short = () => (
  <div style={{ maxWidth: 520 }}>
    <RunItem run={sampleRuns[1]} variant="short" loading="idle" loadingRunId={null} onDelete={noDelete} isEntering={false} />
  </div>
);

export const List = () => (
  <div style={{ display: 'grid', gap: 12, maxWidth: 760 }}>
    {sampleRuns.slice(2, 4).map((run) => (
      <RunItem key={run.runId} run={run} variant="full" loading="idle" loadingRunId={null} onDelete={noDelete} isEntering={false} />
    ))}
  </div>
);
