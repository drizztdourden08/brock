/* @layer core @kind logic */
import type { PlayCtx } from '../session/play-context.type';
import type { PlayFound } from './play-seek-tools.type';
import { pointOf } from './point-of';
import { sendInRound } from './send-in-round';

const claimFind = (ctx: PlayCtx, { hider, place, ...point }: PlayFound): boolean =>
  sendInRound(ctx, (round) => ({
    type: 'seek.found',
    round,
    hider,
    ...(place === undefined ? {} : { place }),
    ...pointOf(point),
  }));

export { claimFind };
