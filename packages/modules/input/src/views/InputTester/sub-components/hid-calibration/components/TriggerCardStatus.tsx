/* @layer renderer-shell @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { TriggerCardStatusProps } from './TriggerCards.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const TriggerCardStatus = (props: TriggerCardStatusProps) => {
  const text = useText();
  const { state, triggerLiveInfo, triggerPickedByte } = props;
  const { item, isPicking, isRecording, isActive, isDone } = state;

  return (
    <>
      {isPicking && (
        <Text as="p" className="hid-cal__desc">
          {text(msg('input:tester.hid.pickTrigger', { byte: triggerPickedByte ?? '-' }))}
        </Text>
      )}
      {isRecording && triggerLiveInfo && <Box className="hid-cal__stick-info">{triggerLiveInfo}</Box>}
      {isRecording && !triggerLiveInfo && <Text as="p" className="hid-cal__desc">{text(msg('input:tester.hid.pressFully'))}</Text>}
      {!isActive && isDone && (
        <Text as="p" className="hid-cal__desc hid-cal__trigger-result">{item.result ?? '-'}</Text>
      )}
    </>
  );
};

export { TriggerCardStatus };
