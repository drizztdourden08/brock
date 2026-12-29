/* @layer core @kind logic */
import type { TimePong } from '@drizztdourden08/archipelia-lobby-protocol';
import { emitPlayEvent } from '../session/emit-play-event';
import type { PlayCtx } from '../session/play-context.type';

const onTimePong = (ctx: PlayCtx, message: TimePong): void => {
  const roundTrip = ctx.now() - message.sent;
  if (roundTrip < 0 || ctx.wire.bestTrip <= roundTrip) return;
  ctx.wire.bestTrip = roundTrip;
  const offset = Math.round(message.server - (message.sent + roundTrip / 2));
  emitPlayEvent(ctx, { type: 'clock', clock: { offset, roundTrip } });
};

export { onTimePong };
