/* @layer renderer-shell @kind component */
import { Button } from '@drizztdourden08/tessera/primitives';
import { PickingButtons } from './PickingButtons';
import { StartPickSkipButtons } from './StartPickSkipButtons';
import { StopButton } from './StopButton';
import type { StickCardActionsProps } from './StickCards.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const StickActionButtons = (props: StickCardActionsProps) => {
  const text = useText();
  const { state, pickedCount, onConfirmPick, onCancelPick, onStopCircle, onReadIdle, onRedo, onStart, onPick, onSkip } = props;
  const { isPicking, isRecording, needsIdle, isDone, otherBusy } = state;

  if (isPicking) {
    return (
      <PickingButtons onConfirm={onConfirmPick} onCancel={onCancelPick} confirmDisabled={pickedCount === 0}>
        {text(msg('input:tester.hid.confirmCount', { count: pickedCount }))}
      </PickingButtons>
    );
  }

  if (isRecording) return <StopButton onStop={onStopCircle} />;

  if (needsIdle) {
    return (
      <>
        <Button variant="primary" size="sm" onClick={onReadIdle} disabled={otherBusy}>
          {text(msg('input:tester.hid.readIdle'))}
        </Button>
        <Button variant="tertiary" size="sm" onClick={onRedo} disabled={otherBusy}>{text(msg('input:tester.common.redo'))}</Button>
      </>
    );
  }

  if (isDone) return <Button variant="tertiary" size="sm" onClick={onRedo} disabled={otherBusy}>{text(msg('input:tester.common.redo'))}</Button>;

  return <StartPickSkipButtons onStart={onStart} onPick={onPick} onSkip={onSkip} disabled={otherBusy} />;
};

export { StickActionButtons };
