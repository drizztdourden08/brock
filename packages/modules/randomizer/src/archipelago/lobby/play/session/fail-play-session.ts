/* @layer core @kind logic */
import type { LobbyFailure } from '../../failure';
import { emitPlayEvent } from './emit-play-event';
import { endPlaySession } from './end-play-session';
import type { PlayCtx } from './play-context.type';

const failPlaySession = (ctx: PlayCtx, failure: LobbyFailure): void => {
  if (ctx.finished) return;
  emitPlayEvent(ctx, { type: 'failed', failure });
  endPlaySession(ctx);
};

export { failPlaySession };
