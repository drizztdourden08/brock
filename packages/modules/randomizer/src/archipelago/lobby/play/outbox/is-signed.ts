/* @layer core @kind logic */
import type { OutboxMessage } from './outbox.type';
import { UNSIGNED_TYPES } from './unsigned-types.constants';

type SignedMessage = Exclude<OutboxMessage, { type: (typeof UNSIGNED_TYPES)[number] }>;

const isSigned = (message: OutboxMessage): message is SignedMessage =>
  !UNSIGNED_TYPES.some((type) => type === message.type);

export { isSigned };
