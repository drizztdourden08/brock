/* @layer core @kind logic */
import type { PlayCtx } from '../session/play-context.type';
import type { PlaySeal } from './play-seek-tools.type';
import { pointOf } from './point-of';
import { sendInRound } from './send-in-round';

const sealPlace = (ctx: PlayCtx, { place, done, ...point }: PlaySeal): boolean =>
  sendInRound(ctx, (round) => ({
    type: 'place.seal',
    round,
    place,
    ...pointOf(point),
    ...(done === undefined ? {} : { done }),
  }));

export { sealPlace };
