/* @layer core @kind logic */
import type { PlayEvent } from '../session/play-event.type';
import type { PlayState } from '../session/play-state.type';

const reduceRound = (state: PlayState, { round }: Extract<PlayEvent, { type: 'round' }>): PlayState => ({
  ...state,
  round,
  foundPlaces: state.round?.round === round.round ? state.foundPlaces : [],
});

export { reduceRound };
