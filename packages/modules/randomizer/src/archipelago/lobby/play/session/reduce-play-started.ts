/* @layer core @kind logic */
import type { PlayEvent } from './play-event.type';
import type { PlayState } from './play-state.type';

const reducePlayStarted = (state: PlayState, event: Extract<PlayEvent, { type: 'started' }>): PlayState => {
  const { started } = event;
  return {
    ...state,
    started,
    room: { state: 'hosting', address: started.room.address },
    progress: null,
    generationFailure: null,
  };
};

export { reducePlayStarted };
