/* @layer core @kind logic */
import type { PlayEvent } from './play-event.type';
import type { PlayState } from './play-state.type';
import { FRESH_RUN } from './fresh-run.constants';

const reducePlayLobbyState = (state: PlayState, event: Extract<PlayEvent, { type: 'lobby-state' }>): PlayState => {
  const { phase, members, play, room, lateJoin } = event.lobbyState;
  const own = members.find((member) => member.id === state.memberId);
  const next: PlayState = {
    ...state,
    phase,
    members,
    lateJoin: lateJoin === true,
    isHost: own?.host ?? state.isHost,
    lobby: state.lobby === null ? null : { ...state.lobby, play, room },
  };
  return phase === 'open' ? { ...next, ...FRESH_RUN } : next;
};

export { reducePlayLobbyState };
