/* @layer renderer-shell @kind component */
import { useCallback } from 'react';
import { Box, Text, Button } from '@drizztdourden08/tessera/primitives';
import { MIN_TRIGGER_RANGE } from '../trigger-calibration.constants';
import type { TriggerStepProps } from '../trigger-calibration.type';
import { TriggerBar } from './TriggerBar';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const TriggerMaxStep = ({ cal, label }: TriggerStepProps) => {
  const text = useText();
  const { setStep } = cal;
  const goReview = useCallback(() => setStep('review'), [setStep]);
  const goRest = useCallback(() => setStep('rest'), [setStep]);
  const tooShallow = cal.maxValue - cal.baseValue < MIN_TRIGGER_RANGE;

  return (
    <Box>
      <Text as="p" className="cal-wizard__para">
        <Text as="strong">{text(msg('input:tester.trigger.fullyPress', { label }))}</Text> {text(msg('input:tester.trigger.holdIt'))}
      </Text>

      <Box className="cal-wizard__value-box">
        <Box>{text(msg('input:tester.trigger.rest', { value: cal.baseValue.toFixed(3) }))}</Box>
        <Box>{text(msg('input:tester.trigger.maxRecorded', { value: cal.maxValue.toFixed(3) }))}</Box>
        <Box>{text(msg('input:tester.trigger.range', { value: (cal.maxValue - cal.baseValue).toFixed(3) }))}</Box>
      </Box>

      <Box className="trigger-cal__bar-row-center">
        <TriggerBar value={cal.rawValue} label={text(msg('input:tester.cal.live', { label }))} step={cal.step} deadzone={cal.deadzone} />
      </Box>

      <Box className="cal-wizard__actions">
        <Button variant="primary" size="sm" onClick={goReview} disabled={tooShallow}>
          {text(msg('input:tester.common.next'))}
        </Button>
        <Button variant="tertiary" size="sm" onClick={goRest}>{text(msg('input:tester.common.back'))}</Button>
        {tooShallow && (
          <Text className="cal-wizard__hint">
            {text(msg('input:tester.trigger.pressFully'))}
          </Text>
        )}
      </Box>
    </Box>
  );
};

export { TriggerMaxStep };
