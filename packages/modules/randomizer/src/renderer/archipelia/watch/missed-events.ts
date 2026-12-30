/* @layer renderer-shell @kind logic */
import type { LobbyEvent, LobbyJoinState } from '../../../archipelago/lobby';
import type { ArchipeliaMembership } from '../membership/membership.type';

const missedAdmission = (state: LobbyJoinState, known: ArchipeliaMembership): LobbyEvent[] =>
  (state.admission === null || state.admission === known.state.kind ? [] : [{ type: 'admission', state: state.admission, reason: state.admissionReason }]);

const missedRoom = ({ started, room, generationFailure }: LobbyJoinState): LobbyEvent[] => {
  if (started === null) return generationFailure === null ? [] : [{ type: 'generation-failed', ...generationFailure }];
  return [{ type: 'started', started }, ...(room === null ? [] : [{ type: 'room' as const, ...room }])];
};

const missedEvents = (state: LobbyJoinState, known: ArchipeliaMembership): LobbyEvent[] => {
  const admission = missedAdmission(state, known);
  const room = missedRoom(state);
  const inOrder = state.end === null ? [...admission, ...room] : [...room, ...admission];
  return state.failure === null ? inOrder : [...inOrder, { type: 'failed', failure: state.failure }];
};

export { missedEvents };
