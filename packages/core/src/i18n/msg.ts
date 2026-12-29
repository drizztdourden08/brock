/* @layer core @kind logic */
import type { ArgsOf, MessageKey } from './message-key.type';
import type { MessageValues } from './message-values.type';
import type { Message } from './text.type';

const msg = <K extends MessageKey>(key: K, ...args: ArgsOf<K>): Message => {
  const values: MessageValues | undefined = args[0];
  return values ? { key, values } : { key };
};

export { msg };
