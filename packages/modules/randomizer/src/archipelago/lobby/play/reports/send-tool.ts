/* @layer core @kind logic */
import type { OutboxMessage } from '../outbox/outbox.type';
import type { PlayCtx } from '../session/play-context.type';
import { canQueue } from './can-queue';
import { queueMessage } from './queue-message';

const sendTool = (ctx: PlayCtx, message: OutboxMessage): boolean => {
  if (!canQueue(ctx, message)) return false;
  queueMessage(ctx, message);
  return true;
};

export { sendTool };
