/* @layer core @kind logic */
import type { RetryCtx } from './schedule-reconnect.type';

const scheduleReconnect = (ctx: RetryCtx, giveUp: () => void): void => {
  ctx.attempts += 1;
  if (ctx.attempts > ctx.maxReconnects) {
    giveUp();
    return;
  }
  ctx.reconnector.schedule();
};

export { scheduleReconnect };
