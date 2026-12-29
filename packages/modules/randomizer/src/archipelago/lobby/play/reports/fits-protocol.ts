/* @layer core @kind logic */
import { PLAY_PROTOCOL_VERSION, validateMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import type { OutboxMessage } from '../outbox/outbox.type';

const numbersFit = (message: OutboxMessage): boolean =>
  message.type !== 'race.report' || message.kind !== 'progress' || message.progress.values.every(Number.isFinite);

const fitsProtocol = (message: OutboxMessage): boolean =>
  numbersFit(message) && validateMessage('c2s', message, PLAY_PROTOCOL_VERSION).length === 0;

export { fitsProtocol };
