/* @layer renderer-shell @kind logic */
import type { CallInput } from './positional-capture.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const callDetailOf = (input: CallInput): Text => {
  const { current, instruction, answered, total } = input;
  if (current) return instruction;
  if (total > 0 && answered >= total) return msg('input:tester.positional.pressNext');
  return msg('input:tester.positional.carryOn');
};

export { callDetailOf };
