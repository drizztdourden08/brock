/* @layer renderer-shell @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { CalibrationHeader, CalibrationStepIndicator } from '../calibration-parts';
import { STICK_STEPS } from './stick-calibration.constants';
import type { StickCalibrationWizardProps } from './stick-calibration.type';
import { useStickCalibration } from './behavior/useStickCalibration';
import { StickCenterStep } from './sub-components/StickCenterStep';
import { StickRangeStep } from './sub-components/StickRangeStep';
import { StickReviewStep } from './sub-components/StickReviewStep';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import './StickCalibrationWizard.css';

const StickCalibrationWizard = (props: StickCalibrationWizardProps) => {
  const text = useText();
  const { onComplete, onCancel, existingCalibration, target, deviceKey } = props;
  const cal = useStickCalibration({ existingCalibration, target, deviceKey });
  const sideTitle = target === 'left' ? msg('input:tester.stick.leftTitle') : msg('input:tester.stick.rightTitle');
  const title = text(target ? sideTitle : msg('input:tester.stick.title'));

  return (
    <Box className="hid-cal stick-cal">
      <CalibrationHeader title={title} onCancel={onCancel} />
      <CalibrationStepIndicator steps={STICK_STEPS} current={cal.step} />
      {cal.step === 'center' && <StickCenterStep cal={cal} target={target} />}
      {cal.step === 'range' && <StickRangeStep cal={cal} target={target} />}
      {cal.step === 'review' && <StickReviewStep cal={cal} onComplete={onComplete} />}
    </Box>
  );
};

export { StickCalibrationWizard };
