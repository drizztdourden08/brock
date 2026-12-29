/* @layer core @kind types */
import type { OutboxMessage } from './outbox.type';
import type { UNSIGNED_TYPES } from './unsigned-types.constants';

type SignedMessage = Exclude<OutboxMessage, { type: (typeof UNSIGNED_TYPES)[number] }>;

export type { SignedMessage };
