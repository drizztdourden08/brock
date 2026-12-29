/* @layer core @kind logic */
import { sendHostTool } from '../reports/send-host-tool';
import type { PlayCtx } from '../session/play-context.type';
import { beginRound } from './begin-round';
import { claimFind } from './claim-find';
import { commitPlace } from './commit-place';
import type { PlaySeekTools } from './play-seek-tools.type';
import { sealPlace } from './seal-place';
import { sendInRound } from './send-in-round';

const createSeekTools = (ctx: PlayCtx): PlaySeekTools => ({
  begin: (options) => beginRound(ctx, options),
  end: () => sendHostTool(ctx, { type: 'round.end' }),
  seal: (seal) => sealPlace(ctx, seal),
  commit: (secret) => commitPlace(ctx, secret),
  reveal: ({ place, salt }) => sendInRound(ctx, (round) => ({ type: 'place.reveal', round, place, salt })),
  found: (claim) => claimFind(ctx, claim),
  answer: ({ seeker, found }) => sendInRound(ctx, (round) => ({ type: 'seek.answer', round, seeker, found })),
});

export { createSeekTools };
