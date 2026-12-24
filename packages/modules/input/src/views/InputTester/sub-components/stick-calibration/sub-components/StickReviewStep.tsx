/* @layer renderer-shell @kind component */
import { useCallback } from 'react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { DeadzoneSlider, ReviewActions } from '../../calibration-parts';
import type { StickReviewStepProps } from '../stick-calibration.type';
import { applyCalibration } from '../apply-calibration';
import { StickCircle } from './StickCircle';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const StickReviewStep = ({ cal, onComplete }: StickReviewStepProps) => {
  const text = useText();
  const { buildCalibration, setStep, restart, calibrateLeft, calibrateRight } = cal;
  const { rawLX, rawLY, rawRX, rawRY, innerDz, setInnerDz, outerDz, setOuterDz } = cal;
  const previewCal = buildCalibration();
  const previewL = applyCalibration(rawLX, rawLY, previewCal.left);
  const previewR = applyCalibration(rawRX, rawRY, previewCal.right);
  const handleSave = useCallback(() => onComplete(buildCalibration()), [onComplete, buildCalibration]);
  const goRange = useCallback(() => setStep('range'), [setStep]);

  return (
    <Box>
      <Text as="p" className="cal-wizard__para">
        <Text as="strong">{text(msg('input:tester.stick.check'))}</Text>
      </Text>
      <Box className="stick-cal__dz-grid">
        <DeadzoneSlider title={text(msg('input:tester.stick.inner'))} value={innerDz} min={0} max={30} note={text(msg('input:tester.stick.innerNote'))} onChange={setInnerDz} />
        <DeadzoneSlider title={text(msg('input:tester.stick.outer'))} value={outerDz} min={70} max={100} note={text(msg('input:tester.stick.outerNote'))} onChange={setOuterDz} />
      </Box>
      <Box className="stick-cal__circles">
        {calibrateLeft && <StickCircle x={previewL.x} y={previewL.y} label={text(msg('input:tester.stick.lCal'))} large showDeadzones innerDeadzone={innerDz} outerDeadzone={outerDz} />}
        {calibrateRight && <StickCircle x={previewR.x} y={previewR.y} label={text(msg('input:tester.stick.rCal'))} large showDeadzones innerDeadzone={innerDz} outerDeadzone={outerDz} />}
      </Box>
      <ReviewActions onSave={handleSave} onBack={goRange} onStartOver={restart} />
    </Box>
  );
};

export { StickReviewStep };
