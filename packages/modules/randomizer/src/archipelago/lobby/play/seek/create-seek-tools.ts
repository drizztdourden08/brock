/* @layer core @kind logic */
import { sendHostTool } from '../reports/send-host-tool';
import type { PlayCtx } from '../session/play-context.type';
import { beginRound } from './begin-round';
import { commitPlace } from './commit-place';
import type { PlaySeekTools } from './play-seek-tools.type';
import { sendInRound } from './send-in-round';

const createSeekTools = (ctx: PlayCtx): PlaySeekTools => ({
  begin: (options) => beginRound(ctx, options),
  end: () => sendHostTool(ctx, { type: 'round.end' }),
  seal: ({ place }) => sendInRound(ctx, (round) => ({ type: 'place.seal', round, place })),
  commit: (secret) => commitPlace(ctx, secret),
  reveal: ({ place, salt }) => sendInRound(ctx, (round) => ({ type: 'place.reveal', round, place, salt })),
  found: ({ hider, place }) =>
    sendInRound(ctx, (round) => ({ type: 'seek.found', round, hider, ...(place === undefined ? {} : { place }) })),
  answer: ({ seeker, found }) => sendInRound(ctx, (round) => ({ type: 'seek.answer', round, seeker, found })),
});

export { createSeekTools };
