/* @layer core @kind logic */
import type { OutboxMessage } from '../outbox/outbox.type';
import { pumpOutbox } from '../outbox/pump-outbox';
import type { PlayCtx } from '../session/play-context.type';

const queueMessage = (ctx: PlayCtx, message: OutboxMessage): void => {
  ctx.outbox.push(message);
  void pumpOutbox(ctx);
};

export { queueMessage };
