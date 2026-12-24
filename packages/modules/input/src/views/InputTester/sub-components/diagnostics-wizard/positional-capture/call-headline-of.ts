/* @layer renderer-shell @kind logic */
import type { CallInput } from './positional-capture.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const callHeadlineOf = (input: CallInput): Text => {
  const { current, answered, total, paused } = input;
  if (current) return current.label;
  if (total > 0 && answered >= total) return msg('input:tester.positional.allAnswered', { total });
  return paused ? msg('input:tester.positional.paused') : msg('input:tester.positional.gettingReady');
};

export { callHeadlineOf };
