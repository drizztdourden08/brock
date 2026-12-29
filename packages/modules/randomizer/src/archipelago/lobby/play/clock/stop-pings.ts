/* @layer core @kind logic */
import type { PlayCtx } from '../session/play-context.type';

const stopPings = (ctx: PlayCtx): void => {
  for (const timer of ctx.wire.pingTimers) clearTimeout(timer);
  ctx.wire.pingTimers = [];
};

export { stopPings };
