/* @layer core @kind logic */
import { emitPlayEvent } from './emit-play-event';
import { endPlaySession } from './end-play-session';
import type { PlayCtx } from './play-context.type';

const closePlaySession = (ctx: PlayCtx): void => {
  if (ctx.finished) return;
  emitPlayEvent(ctx, { type: 'closed', reason: 'caller' });
  endPlaySession(ctx);
};

export { closePlaySession };
