/* @layer core @kind logic */
import type { RaceStart } from '@drizztdourden08/archipelia-lobby-protocol';
import { startPings } from '../clock/start-pings';
import { emitPlayEvent } from './emit-play-event';
import type { PlayCtx } from './play-context.type';

const onRaceStart = (ctx: PlayCtx, start: RaceStart): void => {
  emitPlayEvent(ctx, { type: 'race-start', start });
  startPings(ctx);
};

export { onRaceStart };
