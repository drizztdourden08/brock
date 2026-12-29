/* @layer core @kind logic */
import type { OutboxMessage } from '../outbox/outbox.type';
import type { PlayCtx } from '../session/play-context.type';
import { fitsProtocol } from './fits-protocol';
import { queueMessage } from './queue-message';

const sendHostTool = (ctx: PlayCtx, message: OutboxMessage): boolean => {
  if (ctx.finished || ctx.leaving || !ctx.wire.welcomed || !ctx.state.isHost) return false;
  if (!fitsProtocol(message)) return false;
  queueMessage(ctx, message);
  return true;
};

export { sendHostTool };
