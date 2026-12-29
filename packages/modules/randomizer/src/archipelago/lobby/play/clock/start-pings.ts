/* @layer core @kind logic */
import type { PlayCtx } from '../session/play-context.type';
import { PING_COUNT, PING_SPACING_MS } from './clock.constants';
import { sendPing } from './send-ping';
import { stopPings } from './stop-pings';

const startPings = (ctx: PlayCtx): void => {
  stopPings(ctx);
  sendPing(ctx);
  ctx.wire.pingTimers = Array.from({ length: PING_COUNT - 1 }, (_, index) =>
    setTimeout(() => sendPing(ctx), (index + 1) * PING_SPACING_MS));
};

export { startPings };
