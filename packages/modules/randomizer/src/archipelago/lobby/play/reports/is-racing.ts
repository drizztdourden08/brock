/* @layer core @kind logic */
import type { PlayCtx } from '../session/play-context.type';

const isRacing = (ctx: PlayCtx): boolean => {
  const { phase, result } = ctx.state;
  return !ctx.finished && !ctx.leaving && result === null && (phase === 'countdown' || phase === 'running');
};

export { isRacing };
