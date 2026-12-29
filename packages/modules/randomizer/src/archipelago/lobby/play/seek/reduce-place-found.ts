/* @layer core @kind logic */
import type { PlayEvent } from '../session/play-event.type';
import type { PlayState } from '../session/play-state.type';

const reducePlaceFound = (state: PlayState, { found }: Extract<PlayEvent, { type: 'place-found' }>): PlayState => ({
  ...state,
  foundPlaces: [...state.foundPlaces.filter((known) => known.hider !== found.hider), found],
});

export { reducePlaceFound };
