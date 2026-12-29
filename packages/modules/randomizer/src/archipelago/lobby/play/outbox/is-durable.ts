/* @layer core @kind logic */
import type { OutboxMessage } from './outbox.type';

const isDurable = (message: OutboxMessage): boolean =>
  message.type === 'race.report' && message.kind !== 'ready' && message.kind !== 'progress';

export { isDurable };
