/* @layer core @kind logic */
import type { EventEntry } from '@drizztdourden08/archipelia-lobby-protocol';
import { emitPlayEvent } from '../session/emit-play-event';
import type { PlayCtx } from '../session/play-context.type';

const onEventEntry = (ctx: PlayCtx, { number, from, at, kind, body }: EventEntry): void => {
  emitPlayEvent(ctx, { type: 'table-event', event: { number, from, at, kind, body } });
};

export { onEventEntry };
