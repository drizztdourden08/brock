/* @layer core @kind logic */
import type { Message } from '@drizztdourden08/brock-core/i18n';

const knownMessages = (values: Readonly<Record<string, Message | undefined>>): Record<string, Message> =>
  Object.fromEntries(Object.entries(values).filter((entry): entry is [string, Message] => entry[1] !== undefined));

export { knownMessages };
