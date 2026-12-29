/* @layer core @kind logic */
import { pumpOutbox } from '../outbox/pump-outbox';
import { emitPlayEvent } from './emit-play-event';
import { endPlaySession } from './end-play-session';
import type { PlayCtx } from './play-context.type';

const sendLeaveAndEnd = (ctx: PlayCtx): void => {
  if (ctx.finished) return;
  try {
    ctx.link?.send({ type: 'leave' });
  } catch {
    ctx.link = null;
  }
  emitPlayEvent(ctx, { type: 'closed', reason: 'left' });
  endPlaySession(ctx);
};

const leavePlaySession = (ctx: PlayCtx): void => {
  if (ctx.finished || ctx.leaving) return;
  ctx.leaving = true;
  void pumpOutbox(ctx).then(() => sendLeaveAndEnd(ctx));
};

export { leavePlaySession };
