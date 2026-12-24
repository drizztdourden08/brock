/* @layer renderer-shell @kind component */
import { Button, Icon } from '@drizztdourden08/tessera/primitives';
import { PickingButtons } from './PickingButtons';
import { StartPickSkipButtons } from './StartPickSkipButtons';
import { StopButton } from './StopButton';
import type { TriggerCardActionsProps } from './TriggerCards.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const TriggerActionButtons = (props: TriggerCardActionsProps) => {
  const text = useText();
  const {
    state, triggerPickedByte, idleRecording, hasIdleResult, onConfirmTriggerPick, onCancelTriggerPick, onStopTrigger,
    onRedo, onStart, onPick, onSkip, onRecordIdle,
  } = props;
  const { item, isPicking, isRecording, isDone, otherBusy } = state;

  if (isPicking) {
    return (
      <PickingButtons onConfirm={onConfirmTriggerPick} onCancel={onCancelTriggerPick} confirmDisabled={triggerPickedByte === null}>
        {text(msg('input:tester.common.confirm'))}
      </PickingButtons>
    );
  }

  if (isRecording) return <StopButton onStop={onStopTrigger} />;

  if (isDone) {
    return (
      <>
        <Button variant="tertiary" size="sm" onClick={onRedo} disabled={otherBusy}>{text(msg('input:tester.common.redo'))}</Button>
        <Button
          variant="tertiary"
          size="sm"
          disabled={idleRecording !== null}
          className={hasIdleResult ? 'input-cal__btn--done' : ''}
          onClick={onRecordIdle}>
          {idleRecording === item.label ? text(msg('input:tester.hid.recording')) : <>{hasIdleResult && <Icon name="check" />} {text(msg('input:tester.hid.idle'))}</>}
        </Button>
      </>
    );
  }

  return <StartPickSkipButtons onStart={onStart} onPick={onPick} onSkip={onSkip} disabled={otherBusy} />;
};

export { TriggerActionButtons };
