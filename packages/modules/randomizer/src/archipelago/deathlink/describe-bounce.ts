/* @layer core @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { englishText } from '../../text/english-text';
import type { BounceDescription } from './describe-bounce.type';

const describeBounce = (data: Record<string, unknown> | undefined): BounceDescription => {
  const { source, cause } = data ?? {};
  const why = typeof cause === 'string' ? cause : '';
  if (typeof source === 'string' && source) return { source, name: source, why };
  const nameText = msg('randomizer:name.someone');
  return { source, name: englishText(nameText), nameText, why };
};

export { describeBounce };
