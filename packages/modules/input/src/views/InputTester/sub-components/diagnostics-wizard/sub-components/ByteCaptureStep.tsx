/* @layer renderer-shell @kind component */
import { forwardRef } from 'react';
import { HidCalibrationWizard } from '../../HidCalibrationWizard';
import type { HidWizardHandle } from '../../HidCalibrationWizard';
import type { ByteCaptureStepProps } from './diagnostics-steps.type';
import { HoldStatusLine } from './HoldStatusLine';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const ByteCaptureStep = forwardRef<HidWizardHandle, ByteCaptureStepProps>((props, ref) => {
  const text = useText();
  const { releaseStatus, deviceKey, initialProfile, capturedEntry, initialProfileId, initialHasGyro, onCapturedCountChange, onComplete, onCancel } = props;

  return (
    <>
      <HoldStatusLine
        status={releaseStatus}
        pendingText={text(msg('input:tester.wizard.releasingHold'))}
        doneText={text(msg('input:tester.wizard.holdDroppedHere'))}
        errorText={text(msg('input:tester.wizard.releaseErrorBelow'))}
      />
      {releaseStatus === 'done' && (
        <HidCalibrationWizard
          ref={ref}
          deviceKey={deviceKey ?? undefined}
          initialProfile={initialProfile}
          capturedEntry={capturedEntry}
          initialProfileId={initialProfileId}
          initialHasGyro={initialHasGyro}
          hideOwnActions
          onCapturedCountChange={onCapturedCountChange}
          onComplete={onComplete}
          onCancel={onCancel}
        />
      )}
    </>
  );
});

ByteCaptureStep.displayName = 'ByteCaptureStep';

export { ByteCaptureStep };
