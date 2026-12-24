/* @layer renderer-shell @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { NextRedoRow, SamplingProgress } from '../../calibration-parts';
import type { TriggerRestStepProps } from '../trigger-calibration.type';
import { TriggerBar } from './TriggerBar';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const TriggerRestStep = ({ cal, label, axisIndex }: TriggerRestStepProps) => {
  const text = useText();
  return (
    <Box>
      <Text as="p" className="cal-wizard__para">
        <Text as="strong">{text(msg('input:tester.trigger.leave', { label }))}</Text>
      </Text>

      {!cal.restDone ? (
        <SamplingProgress progress={cal.restProgress} />
      ) : (
        <Box>
          <Box className="cal-wizard__value-box">
            {text(msg('input:tester.trigger.restValue', { value: cal.baseValue.toFixed(3) }))}
          </Box>
          <NextRedoRow onNext={cal.advanceToMax} onRedo={cal.resetRest} />
        </Box>
      )}

      <Box className="trigger-cal__bar-row">
        <TriggerBar value={cal.rawValue} label={text(msg('input:tester.cal.raw', { label }))} step={cal.step} deadzone={cal.deadzone} />
        <Box className="trigger-cal__mono">
          <Box>{text(msg('input:tester.trigger.axis', { index: axisIndex, value: cal.rawValue.toFixed(4) }))}</Box>
          {cal.rawByte !== null && <Box>{text(msg('input:tester.trigger.byte', { value: cal.rawByte, hex: cal.rawByte.toString(16).padStart(2, '0') }))}</Box>}
        </Box>
      </Box>
    </Box>
  );
};

export { TriggerRestStep };
