/* @layer core @kind logic */
import type { PlayEvent } from './play-event.type';
import type { PlayState } from './play-state.type';

const reducePlayWelcome = (state: PlayState, event: Extract<PlayEvent, { type: 'welcome' }>): PlayState => {
  const { member, lobby } = event.welcome;
  return {
    ...state,
    status: 'joined',
    token: member.token,
    memberId: member.id,
    resumed: member.resumed === true,
    isHost: member.host,
    lobby: { id: lobby.id, name: lobby.name, play: lobby.play, room: lobby.room },
    phase: lobby.phase,
    table: state.table === null ? null : { ...state.table, ready: false },
  };
};

export { reducePlayWelcome };
