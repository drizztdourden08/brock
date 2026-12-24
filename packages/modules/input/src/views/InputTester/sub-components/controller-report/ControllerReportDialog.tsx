/* @layer renderer-shell @kind component */
import { DialogShell } from '@drizztdourden08/tessera/composites';
import { Box } from '@drizztdourden08/tessera/primitives';
import { useControllerReportForm } from './behavior/useControllerReportForm';
import { useReportDialogControls } from './behavior/useReportDialogControls';
import { buildReportStepLabels, reportStepIndex } from './report-step-labels';
import { ReportActions } from './sub-components/ReportActions';
import { ReportBody } from './sub-components/ReportBody';
import { StepIndicator } from './sub-components/StepIndicator';
import type { ControllerReportDialogProps } from './ControllerReportDialog.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import './ControllerReportDialog.css';

const ControllerReportDialog = (props: ControllerReportDialogProps) => {
  const text = useText();
  const { open, onClose, deviceKey, identity, debugText, submit, subjectPrefix, recordLinkLabel } = props;
  const form = useControllerReportForm({ deviceKey, identity, debugText, submit, subjectPrefix });
  const controls = useReportDialogControls({ form, onClose, recordLinkLabel });
  const showResult = open && controls.filed !== null;

  return (
    <DialogShell
      open={open}
      onClose={controls.closeForm}
      title={showResult ? text(msg('input:tester.report.filedTitle')) : text(msg('input:tester.report.title'))}
      headerExtra={!showResult && <StepIndicator labels={buildReportStepLabels(form.wizard)} current={reportStepIndex(form.step, form.wizard)} />}
      className="controller-report controller-report--wide"
      actions={<ReportActions form={form} controls={controls} />}
    >
      <Box className="controller-report__body">
        <ReportBody form={form} controls={controls} />
      </Box>
    </DialogShell>
  );
};

export { ControllerReportDialog };
