/* @layer renderer-shell @kind logic */
import { confirmAction } from '../stores/confirm-action';
import { discardChanges } from './discard-changes';
import { leaveGuards } from './leave-guards';

const whenLeft = (leave: () => void): void => {
  if (!leaveGuards.dirty()) {
    leave();
    return;
  }
  void confirmAction(discardChanges()).then((discard) => {
    if (discard) leave();
  });
};

export { whenLeft };
