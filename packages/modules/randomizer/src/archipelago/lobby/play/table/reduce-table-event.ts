/* @layer core @kind logic */
import type { PlayEvent } from '../session/play-event.type';
import type { PlayState } from '../session/play-state.type';
import { mergeEvents } from './merge-events';
import { tableOf } from './table-of';

const reduceTableEvent = (state: PlayState, { event }: Extract<PlayEvent, { type: 'table-event' }>): PlayState => {
  const table = tableOf(state.table);
  return { ...state, table: { ...table, events: mergeEvents(table.events, [event]) } };
};

export { reduceTableEvent };
