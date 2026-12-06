import { DayDetails, RuneraRoot, sampleRuns } from '@runera/web';

const noop = () => {};

export const RunDay = () => (
  <RuneraRoot pathname="/user/dashboard">
    <DayDetails date={new Date(sampleRuns[0].startTime)} onClose={noop} />
  </RuneraRoot>
);

export const RestDay = () => {
  const d = new Date(sampleRuns[0].startTime);
  d.setDate(d.getDate() - 1);
  return (
    <RuneraRoot pathname="/user/dashboard">
      <DayDetails date={d} onClose={noop} />
    </RuneraRoot>
  );
};
