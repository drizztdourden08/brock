/* @layer core @kind logic */
import { sendHostTool } from '../reports/send-host-tool';
import type { PlayCtx } from '../session/play-context.type';
import type { PlayRoundOptions } from './play-seek-tools.type';

const beginRound = (ctx: PlayCtx, { hiders, hideMs, seekMs }: PlayRoundOptions): boolean =>
  sendHostTool(ctx, {
    type: 'round.begin',
    hideMs,
    ...(hiders === undefined ? {} : { hiders }),
    ...(seekMs === undefined ? {} : { seekMs }),
  });

export { beginRound };
