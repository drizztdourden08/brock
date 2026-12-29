/* @layer core @kind logic */
import { PLAY_PROTOCOL_VERSION, validateMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import type { OutboxMessage } from '../outbox/outbox.type';

const progressFits = (message: OutboxMessage): boolean =>
  message.type !== 'race.report' || message.kind !== 'progress' || message.progress.values.every(Number.isFinite);

const pointFits = (message: OutboxMessage): boolean =>
  (message.type !== 'place.seal' && message.type !== 'seek.found') ||
  (Number.isFinite(message.x ?? 0) && Number.isFinite(message.y ?? 0));

const fitsProtocol = (message: OutboxMessage): boolean =>
  progressFits(message) && pointFits(message) && validateMessage('c2s', message, PLAY_PROTOCOL_VERSION).length === 0;

export { fitsProtocol };
