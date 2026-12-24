/* @layer renderer-shell @kind component */
import { Text } from '@drizztdourden08/tessera/primitives';
import { ReportSection } from '../../controller-report/sub-components/ReportSection';
import type { ByteCaptureSummaryProps } from './diagnostics-steps.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const ByteCaptureSummary = (props: ByteCaptureSummaryProps) => {
  const text = useText();
  const { byteCapture, hasByteCapability } = props;

  if (!hasByteCapability) {
    return (
      <Text as="p" className="diagnostics-wizard__summary-empty">
        {text(msg('input:tester.wizard.xinput'))}
      </Text>
    );
  }

  if (!byteCapture) {
    return <Text as="p" className="diagnostics-wizard__summary-empty">{text(msg('input:tester.wizard.noByteCapture'))}</Text>;
  }

  return (
    <>
      <Text as="p">
        {text(msg('input:tester.wizard.byteSummary', { buttons: Object.keys(byteCapture.buttons).length, axes: Object.keys(byteCapture.axes).length, length: String(byteCapture.reportLength) }))}
      </Text>
      <ReportSection label={text(msg('input:tester.wizard.byteJson'))} text={JSON.stringify(byteCapture, null, 2)} />
    </>
  );
};

export { ByteCaptureSummary };
