/* @layer core @kind logic */
import type { PlayCtx } from '../session/play-context.type';

const serverNow = (ctx: PlayCtx): number => Math.round(ctx.now() + (ctx.state.clock?.offset ?? 0));

export { serverNow };
