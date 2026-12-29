/* @layer core @kind logic */
import type { OutboxMessage } from '../outbox/outbox.type';
import type { PlayCtx } from '../session/play-context.type';
import { sendTool } from './send-tool';

const sendHostTool = (ctx: PlayCtx, message: OutboxMessage): boolean => ctx.state.isHost && sendTool(ctx, message);

export { sendHostTool };
