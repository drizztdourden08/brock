/* @layer renderer-shell @kind component */
import { Button } from '@drizztdourden08/tessera/primitives';
import { COPY_LABELS } from '../../diagnostics-wizard/diagnostics-wizard.constants';
import { DiagnosticsStepActions } from '../../diagnostics-wizard/sub-components/DiagnosticsStepActions';
import { FlashButton } from '../../diagnostics-wizard/sub-components/FlashButton';
import type { ReportDialogPartProps } from '../report-dialog-controls.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const DiagnosticsReportActions = (props: ReportDialogPartProps) => {
  const text = useText();
  const { form, controls } = props;
  const { wizard } = form;
  const { closeForm, copyStatus, handleCopy, goUserInfo, handleByteCaptureNext, capturedCount } = controls;
  const cancel = <Button variant="danger" onClick={closeForm}>{text(msg('input:tester.common.cancel'))}</Button>;

  if (wizard.step !== 'summary') {
    return (
      <DiagnosticsStepActions
        wizard={wizard}
        cancelAction={cancel}
        introBack={goUserInfo}
        onByteCaptureNext={handleByteCaptureNext}
        capturedCount={capturedCount}
      />
    );
  }

  return (
    <>
      {cancel}
      <Button variant="secondary" onClick={wizard.goBack} disabled={wizard.restoreStatus !== 'done'}>{text(msg('input:tester.common.back'))}</Button>
      <FlashButton status={copyStatus} onClick={handleCopy} labels={COPY_LABELS} />
      <Button variant="primary" onClick={form.finishDiagnostics} disabled={!wizard.byteCapture}>
        {text(msg('input:tester.report.useCapture'))}
      </Button>
    </>
  );
};

export { DiagnosticsReportActions };
