/* @layer core @kind logic */
import type { TimePong } from '@drizztdourden08/archipelia-lobby-protocol';
import { emitPlayEvent } from '../session/emit-play-event';
import type { PlayCtx } from '../session/play-context.type';

const onTimePong = (ctx: PlayCtx, message: TimePong): void => {
  const roundTrip = ctx.now() - message.sent;
  const best = ctx.state.clock;
  if (roundTrip < 0 || (best !== null && best.roundTrip <= roundTrip)) return;
  const offset = Math.round(message.server - (message.sent + roundTrip / 2));
  emitPlayEvent(ctx, { type: 'clock', clock: { offset, roundTrip } });
};

export { onTimePong };
