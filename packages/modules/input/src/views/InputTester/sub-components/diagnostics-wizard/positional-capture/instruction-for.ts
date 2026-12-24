/* @layer renderer-shell @kind logic */
import type { PositionalTarget } from './positional-capture.type';
import { isTriggerTarget } from './is-trigger-target';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const instructionFor = (target: PositionalTarget): Text => {
  if (target.kind === 'button') return msg('input:tester.positional.press', { label: target.label });
  if (isTriggerTarget(target)) return msg('input:tester.positional.pressTrigger', { label: target.label });
  return msg('input:tester.positional.rotate', { label: target.label });
};

export { instructionFor };
