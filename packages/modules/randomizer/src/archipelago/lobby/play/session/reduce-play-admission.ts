/* @layer core @kind logic */
import type { PlayEvent } from './play-event.type';
import type { PlayState } from './play-state.type';

const reducePlayAdmission = (state: PlayState, event: Extract<PlayEvent, { type: 'admission' }>): PlayState => {
  if (event.state !== 'refused' && event.state !== 'removed') return state;
  return { ...state, status: 'ended', end: event.state, forgetToken: true };
};

export { reducePlayAdmission };
