/* @layer renderer-shell @kind logic */
import type { PositionalCaptureRecord, RecordOutcome } from './positional-capture.type';
import { msg } from '@drizztdourden08/brock-core/i18n';

const recordOutcomeOf = (record: PositionalCaptureRecord): RecordOutcome => {
  if (record.status === 'skipped') return { kind: 'skipped', text: msg('input:tester.positional.skipped') };
  if (record.mismatch) return { kind: 'mismatch', text: msg('input:tester.positional.mismatch') };
  return { kind: 'match', text: record.expectedIndex === null ? msg('input:tester.positional.recorded') : msg('input:tester.positional.asExpected') };
};

export { recordOutcomeOf };
