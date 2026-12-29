/* @layer core @kind logic */
import { dropPlayWire } from './drop-play-wire';
import type { PlayCtx } from './play-context.type';

const endPlaySession = (ctx: PlayCtx): void => {
  if (ctx.finished) return;
  ctx.finished = true;
  ctx.reconnector.cancel();
  dropPlayWire(ctx, 'The lobby session ended.');
  ctx.outbox = [];
  const { link } = ctx;
  ctx.link = null;
  link?.close();
  ctx.settle(ctx.state);
};

export { endPlaySession };
