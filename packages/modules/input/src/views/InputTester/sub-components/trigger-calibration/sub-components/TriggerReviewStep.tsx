/* @layer renderer-shell @kind component */
import { useCallback } from 'react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { DeadzoneSlider, ReviewActions } from '../../calibration-parts';
import type { TriggerReviewStepProps } from '../trigger-calibration.type';
import { TriggerBar } from './TriggerBar';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const TriggerReviewStep = ({ cal, onComplete }: TriggerReviewStepProps) => {
  const text = useText();
  const { baseValue, maxValue, deadzone, setDeadzone, setStep, resetRest } = cal;
  const handleSave = useCallback(
    () => onComplete({ base: baseValue, max: maxValue, deadzone }),
    [onComplete, baseValue, maxValue, deadzone],
  );
  const goMax = useCallback(() => setStep('max'), [setStep]);
  const startOver = useCallback(() => { resetRest(); setStep('rest'); }, [resetRest, setStep]);

  return (
    <Box>
      <Text as="p" className="cal-wizard__para">
        <Text as="strong">{text(msg('input:tester.trigger.check'))}</Text>
      </Text>

      <Box className="trigger-cal__dz-box">
        <DeadzoneSlider title={text(msg('input:tester.trigger.deadzone'))} value={deadzone} min={0} max={20} note={text(msg('input:tester.trigger.deadzoneNote'))} onChange={setDeadzone} />
      </Box>

      <Box className="trigger-cal__bar-pair">
        <TriggerBar value={cal.rawValue} label={text(msg('input:tester.trigger.raw'))} step={cal.step} deadzone={deadzone} />
        <TriggerBar value={cal.calibratedValue()} label={text(msg('input:tester.trigger.calibrated'))} step={cal.step} deadzone={deadzone} />
      </Box>

      <ReviewActions onSave={handleSave} onBack={goMax} onStartOver={startOver} />
    </Box>
  );
};

export { TriggerReviewStep };
