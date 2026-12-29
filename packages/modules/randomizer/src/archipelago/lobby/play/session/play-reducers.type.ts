/* @layer core @kind types */
import type { PlayEvent } from './play-event.type';
import type { PlayState } from './play-state.type';

type PlayReducers = {
  [K in PlayEvent['type']]: (state: PlayState, event: Extract<PlayEvent, { type: K }>) => PlayState;
};

export type { PlayReducers };
