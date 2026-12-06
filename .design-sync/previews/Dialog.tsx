import type { ReactNode } from 'react';
import { Dialog, sampleRuns } from '@runera/web';

const noop = () => {};

// Dialog is a position: fixed overlay. The transform makes this frame the
// containing block, so the backdrop and centred card stay inside the cell.
const Frame = ({ height, children }: { height: number; children: ReactNode }) => (
  <div style={{ position: 'relative', width: '100%', height, transform: 'translateZ(0)', overflow: 'hidden', borderRadius: 16 }}>
    {children}
  </div>
);

export const DeleteRun = () => (
  <Frame height={420}>
    <Dialog
      isOpen
      variant="confirmDialog"
      title="Delete this run?"
      text="“Morning base run” and its splits will be removed from your history and stats. This can't be undone."
      action1Text="Delete run"
      onAction1={noop}
      action2Text="Keep it"
      onAction2={noop}
    />
  </Frame>
);

export const DayDetailsOverlay = () => (
  <Frame height={620}>
    <Dialog isOpen variant="dayDetails" date={new Date(sampleRuns[0].startTime)} onClose={noop} />
  </Frame>
);
