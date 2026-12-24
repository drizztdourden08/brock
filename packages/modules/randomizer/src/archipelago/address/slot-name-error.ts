/* @layer core @kind logic */
import { msg, type Message } from '@drizztdourden08/brock-core/i18n';
import { FORBIDDEN_SLOT_CHARS, MAX_SLOT_NAME_LENGTH } from './slot-name.constants';

const slotNameError = (name: string): Message | null => {
  if (name === '') return null;
  if (name !== name.trim()) return msg('randomizer:slot-name.edge-space');
  if ([...name].length > MAX_SLOT_NAME_LENGTH) return msg('randomizer:slot-name.too-long', { max: MAX_SLOT_NAME_LENGTH });
  if (FORBIDDEN_SLOT_CHARS.test(name)) return msg('randomizer:slot-name.characters');
  return null;
};

export { slotNameError };
