/* @layer renderer-shell @kind component */
import { useCallback } from 'react';
import { Button } from '@drizztdourden08/tessera/primitives';
import { BackNextActions } from './BackNextActions';
import type { DiagnosticsStepActionsProps } from './diagnostics-steps.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const DiagnosticsStepActions = (props: DiagnosticsStepActionsProps) => {
  const text = useText();
  const { wizard, cancelAction, introBack, onByteCaptureNext, capturedCount } = props;
  const { confirmChoice } = wizard;
  const handleConfirm = useCallback(() => { void confirmChoice(); }, [confirmChoice]);

  if (wizard.step === 'intro') {
    return (
      <>
        {cancelAction}
        {introBack && <Button variant="secondary" onClick={introBack}>{text(msg('input:tester.common.back'))}</Button>}
        <Button variant="primary" onClick={wizard.goNext} disabled={wizard.releaseStatus !== 'done'}>{text(msg('input:tester.common.next'))}</Button>
      </>
    );
  }

  if (wizard.step === 'choose-controller') {
    const capturingLayout = wizard.layoutStage === 'starting' || wizard.layoutStage === 'fetching' || wizard.layoutStage === 'stopping';
    return (
      <BackNextActions
        cancelAction={cancelAction}
        onBack={wizard.goBack}
        onNext={handleConfirm}
        nextDisabled={wizard.deviceKey === null || capturingLayout}
      />
    );
  }

  if (wizard.step === 'byte-capture') {
    return (
      <BackNextActions cancelAction={cancelAction} onBack={wizard.goBack} onNext={onByteCaptureNext} nextDisabled={capturedCount === 0} />
    );
  }

  if (wizard.step === 'positional-capture') {
    const notRestored = wizard.restoreStatus !== 'done';
    return (
      <BackNextActions
        cancelAction={cancelAction}
        onBack={wizard.goBack}
        onNext={wizard.goNext}
        backDisabled={notRestored}
        nextDisabled={notRestored}
      />
    );
  }

  return null;
};

export { DiagnosticsStepActions };
