/* @layer renderer-shell @kind component */
import { Button } from '@drizztdourden08/tessera/primitives';
import type { ReportDialogPartProps } from '../report-dialog-controls.type';
import { DiagnosticsReportActions } from './DiagnosticsReportActions';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import { DEFAULT_RECORD_LINK_LABEL } from '../controller-report.constants';

const ReportActions = (props: ReportDialogPartProps) => {
  const text = useText();
  const { form, controls } = props;
  const { closeForm, filed, goAbout, goUserInfo, goDiagnostics, openRecord, openIssue, recordLinkLabel } = controls;

  if (filed) {
    return (
      <>
        <Button variant="secondary" onClick={closeForm}>{text(msg('input:tester.common.close'))}</Button>
        {filed.recordUrl && <Button variant="secondary" onClick={openRecord}>{recordLinkLabel ?? text(DEFAULT_RECORD_LINK_LABEL)}</Button>}
        {filed.issueUrl !== '' && <Button variant="primary" onClick={openIssue}>{text(msg('input:tester.report.openGithub'))}</Button>}
      </>
    );
  }

  if (form.step === 'about') {
    return (
      <>
        <Button variant="danger" onClick={closeForm}>{text(msg('input:tester.common.cancel'))}</Button>
        <Button variant="primary" onClick={goUserInfo}>{text(msg('input:tester.common.next'))}</Button>
      </>
    );
  }

  if (form.step === 'user-info') {
    return (
      <>
        <Button variant="secondary" onClick={goAbout}>{text(msg('input:tester.common.back'))}</Button>
        <Button variant="primary" onClick={goDiagnostics} disabled={!form.canLeaveUserInfo}>{text(msg('input:tester.common.next'))}</Button>
      </>
    );
  }

  if (form.step === 'diagnostics') return <DiagnosticsReportActions form={form} controls={controls} />;

  return (
    <>
      <Button variant="secondary" onClick={form.backToDiagnostics}>{text(msg('input:tester.common.back'))}</Button>
      <Button variant="primary" onClick={form.submit} disabled={!form.canSubmit}>
        {form.status === 'submitting' ? text(msg('input:tester.report.submitting')) : text(msg('input:tester.report.send'))}
      </Button>
    </>
  );
};

export { ReportActions };
