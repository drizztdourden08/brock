/* @layer renderer-shell @kind component */
import { Text } from '@drizztdourden08/tessera/primitives';
import { describeReportContact } from '../behavior/describe-report-contact';
import { stringifyOrEmpty } from '../behavior/stringify-or-empty';
import type { ConfirmStepProps } from '../controller-report-form.type';
import { ReportSection } from './ReportSection';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const ConfirmStep = (props: ConfirmStepProps) => {
  const text = useText();
  const { identity, email, name, additionalInfo, debugText, detection, calibrationMap, diagnosticsReport, status } = props;
  const contact = describeReportContact({ identity, email, name });

  return (
    <>
      <Text as="p">
        <Text as="strong">{identity ? text(msg('input:tester.report.reportingAsStrong')) : text(msg('input:tester.report.contact'))}</Text> {contact}
      </Text>
      <ReportSection label={text(msg('input:tester.report.additionalEntered'))} text={additionalInfo.trim() || text(msg('input:tester.report.noneProvided'))} />

      <Text as="p">
        <Text as="strong">{text(msg('input:tester.report.detectedAs'))}</Text> {detection.detectedName} ({detection.vendorId}:{detection.productId})
      </Text>
      <Text as="p">
        <Text as="strong">{text(msg('input:tester.report.sdlMatch'))}</Text> {detection.sdlMatch ?? text(msg('input:tester.report.noneFound'))}
      </Text>
      <Text as="p">
        <Text as="strong">{text(msg('input:tester.report.inputType'))}</Text> {detection.inputApi}
      </Text>

      <ReportSection label={text(msg('input:tester.report.hidRead'))} text={detection.hidReport} />
      <ReportSection label={text(msg('input:tester.report.byteMap'))} text={stringifyOrEmpty(calibrationMap)} />
      <ReportSection label={text(msg('input:tester.report.diagnostics'))} text={stringifyOrEmpty(diagnosticsReport)} />
      <ReportSection label={text(msg('input:tester.report.debug'))} text={debugText ?? text(msg('input:tester.common.collecting'))} />

      <Text as="p" className="controller-report__disclaimer">
        {text(msg('input:tester.report.disclaimer'))}
        {' '}
        {identity ? text(msg('input:tester.report.namesAccount')) : text(msg('input:tester.report.emailPrivate'))}
      </Text>

      {status === 'error' && (
        <Text className="controller-report__status controller-report__status--error">
          {text(msg('input:tester.report.fileFailed'))}
        </Text>
      )}
    </>
  );
};

export { ConfirmStep };
