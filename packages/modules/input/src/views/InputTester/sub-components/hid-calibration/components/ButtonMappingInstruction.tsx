/* @layer renderer-shell @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { ButtonMappingInstructionProps } from './ButtonMapping.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const ButtonMappingInstruction = (props: ButtonMappingInstructionProps) => {
  const text = useText();
  const { items, activeIndex, captureState, axisSubStep, instruction, showAxisSubStep } = props;
  const showSubStep = showAxisSubStep && items[activeIndex]?.kind === 'axis' && captureState === 'waiting-press';

  return (
    <Box className="hid-cal__instruction">
      {text(instruction)}
      {showSubStep && (
        <Text className="hid-cal__axis-sub">
          [{axisSubStep === 'pos' ? text(msg('input:tester.hid.positive')) : text(msg('input:tester.hid.negative'))}]
        </Text>
      )}
    </Box>
  );
};

export { ButtonMappingInstruction };
