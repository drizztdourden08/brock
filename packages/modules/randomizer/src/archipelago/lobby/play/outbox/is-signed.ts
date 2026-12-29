/* @layer core @kind logic */
import type { OutboxMessage } from './outbox.type';
import type { SignedMessage } from './signed-message.type';
import { UNSIGNED_TYPES } from './unsigned-types.constants';

const isSigned = (message: OutboxMessage): message is SignedMessage =>
  !UNSIGNED_TYPES.some((type) => type === message.type);

export { isSigned };
