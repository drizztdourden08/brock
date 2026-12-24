/* @layer renderer-shell @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { StickCardResult } from './StickCardResult';
import type { StickCardStatusProps } from './StickCards.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const StickCardStatus = (props: StickCardStatusProps) => {
  const text = useText();
  const { state, stickLiveInfo, stickPickedBytes } = props;
  const { isPicking, isRecording, isActive, needsIdle, isDone, xItem, yItem } = state;

  return (
    <>
      {isPicking && (
        <Text as="p" className="hid-cal__desc">
          {text(msg('input:tester.hid.pickStick', { bytes: stickPickedBytes.join(', ') }))}
        </Text>
      )}
      {isRecording && stickLiveInfo && <Box className="hid-cal__stick-info">{stickLiveInfo}</Box>}
      {isRecording && !stickLiveInfo && <Text as="p" className="hid-cal__desc">{text(msg('input:tester.hid.rotateCircle'))}</Text>}
      {!isActive && needsIdle && (
        <Text as="p" className="hid-cal__stick-idle-prompt">
          {text(msg('input:tester.hid.bytesFound'))}
        </Text>
      )}
      {!isActive && isDone && <StickCardResult xItem={xItem} yItem={yItem} />}
    </>
  );
};

export { StickCardStatus };
