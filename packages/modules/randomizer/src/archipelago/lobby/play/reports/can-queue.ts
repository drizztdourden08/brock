/* @layer core @kind logic */
import type { OutboxMessage } from '../outbox/outbox.type';
import type { PlayCtx } from '../session/play-context.type';
import { fitsProtocol } from './fits-protocol';

const canQueue = (ctx: PlayCtx, message: OutboxMessage): boolean =>
  !ctx.finished && !ctx.leaving && ctx.wire.welcomed && fitsProtocol(message);

export { canQueue };
