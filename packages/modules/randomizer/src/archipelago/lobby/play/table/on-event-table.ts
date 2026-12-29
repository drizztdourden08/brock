/* @layer core @kind logic */
import type { EventTable } from '@drizztdourden08/archipelia-lobby-protocol';
import { emitPlayEvent } from '../session/emit-play-event';
import type { PlayCtx } from '../session/play-context.type';
import { mergeEvents } from './merge-events';
import { tableOf } from './table-of';

const onEventTable = (ctx: PlayCtx, { entries, done }: EventTable): void => {
  const known = tableOf(ctx.state.table);
  const table = { ...known, events: mergeEvents(known.events, entries), ready: done || known.ready };
  emitPlayEvent(ctx, { type: 'table', table });
};

export { onEventTable };
