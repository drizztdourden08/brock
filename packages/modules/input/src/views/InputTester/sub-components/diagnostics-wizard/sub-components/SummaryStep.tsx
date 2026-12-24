/* @layer renderer-shell @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { ReportSection } from '../../controller-report/sub-components/ReportSection';
import { ByteCaptureSummary } from './ByteCaptureSummary';
import type { SummaryStepProps } from './diagnostics-steps.type';
import { PositionalSummaryTable } from './PositionalSummaryTable';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const SummaryStep = (props: SummaryStepProps) => {
  const text = useText();
  const { byteCapture, hasByteCapability, positionalRecords } = props;
  const records = positionalRecords.filter(Boolean);
  const captured = records.filter((r) => r.status === 'captured');
  const mismatches = captured.filter((r) => r.mismatch);

  return (
    <Box className="diagnostics-wizard__summary">
      <Box className="diagnostics-wizard__summary-col">
        <Text as="h4">{text(msg('input:tester.wizard.stepByte'))}</Text>
        <ByteCaptureSummary byteCapture={byteCapture} hasByteCapability={hasByteCapability} />
      </Box>

      <Box className="diagnostics-wizard__summary-col">
        <Text as="h4">{text(msg('input:tester.wizard.stepPositional'))}</Text>
        {records.length > 0 ? (
          <>
            <Text as="p">
              {text(msg('input:tester.wizard.answeredCount', { captured: captured.length, total: records.length }))}
              {mismatches.length > 0 && ` ${text(msg('input:tester.wizard.mismatches', { count: mismatches.length }))}`}
            </Text>
            <PositionalSummaryTable records={records} />
            <ReportSection label={text(msg('input:tester.wizard.positionalJson'))} text={JSON.stringify(records, null, 2)} />
          </>
        ) : (
          <Text as="p" className="diagnostics-wizard__summary-empty">{text(msg('input:tester.wizard.noPositional'))}</Text>
        )}
      </Box>
    </Box>
  );
};

export { SummaryStep };
