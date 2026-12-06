import { ConfirmDialog } from '@runera/web';

const noop = () => {};

export const DeleteRun = () => (
  <ConfirmDialog
    title="Delete this run?"
    text="“Morning base run” and its splits will be removed from your history and stats. This can't be undone."
    action1Text="Delete run"
    onAction1={noop}
    action2Text="Keep it"
    onAction2={noop}
  />
);

export const DiscardChanges = () => (
  <ConfirmDialog
    title="Discard your changes?"
    text="You edited the distance and notes for “Tempo 5k”. Leaving now will lose those edits."
    action1Text="Discard"
    onAction1={noop}
    action2Text="Keep editing"
    onAction2={noop}
  />
);

export const LogOut = () => (
  <ConfirmDialog
    title="Log out of Runera?"
    text="Your runs are saved to your account. You can log back in any time to keep tracking."
    action1Text="Log out"
    onAction1={noop}
    action2Text="Stay signed in"
    onAction2={noop}
  />
);
