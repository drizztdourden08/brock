/* @layer core @kind constants */
import type { OutboxMessage } from './outbox.type';

const UNSIGNED_TYPES: OutboxMessage['type'][] = ['event.append', 'table.keeper', 'relay.send', 'live.send', 'picture.send'];

export { UNSIGNED_TYPES };
