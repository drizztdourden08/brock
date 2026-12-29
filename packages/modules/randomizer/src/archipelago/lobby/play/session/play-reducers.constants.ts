/* @layer core @kind constants */
import { localStart } from '../clock/local-start';
import { reducePlaceFound } from '../seek/reduce-place-found';
import { reduceRound } from '../seek/reduce-round';
import { reduceTableEvent } from '../table/reduce-table-event';
import type { PlayReducers } from './play-reducers.type';
import { reducePlayAdmission } from './reduce-play-admission';
import { reducePlayLobbyState } from './reduce-play-lobby-state';
import { reducePlayStarted } from './reduce-play-started';
import { reducePlayWelcome } from './reduce-play-welcome';

const PLAY_REDUCERS: PlayReducers = {
  connected: (state) => state,
  welcome: reducePlayWelcome,
  'lobby-state': reducePlayLobbyState,
  setup: (state, event) => ({ ...state, setup: event.setup }),
  'setup-check': (state, event) => ({ ...state, setupCheck: event.check }),
  clock: (state, event) => ({
    ...state,
    clock: event.clock,
    start: state.start === null ? null : localStart(state.start, event.clock),
  }),
  'race-start': (state, event) => {
    const { at, countdownMs, visibility } = event.start;
    return { ...state, start: localStart({ at, localAt: at, countdownMs, visibility }, state.clock) };
  },
  progress: (state, event) => ({ ...state, progress: event.progress, generationFailure: null }),
  'generation-failed': (state, { stage, message }) => ({ ...state, progress: null, generationFailure: { stage, message } }),
  started: reducePlayStarted,
  room: (state, event) => ({ ...state, room: { state: event.state, address: event.address } }),
  standings: (state, event) => ({ ...state, standings: event.standings.rows }),
  results: (state, event) => ({ ...state, results: event.results }),
  result: (state, event) => ({ ...state, result: event.result }),
  round: reduceRound,
  'round-results': (state, event) => ({ ...state, roundResults: event.results, round: null }),
  'place-found': reducePlaceFound,
  table: (state, event) => ({ ...state, table: event.table }),
  'table-event': reduceTableEvent,
  relay: (state) => state,
  live: (state) => state,
  picture: (state) => state,
  admission: reducePlayAdmission,
  problem: (state, event) => ({ ...state, problem: event.problem }),
  reconnecting: (state) => ({ ...state, status: 'reconnecting' }),
  failed: (state, event) => ({
    ...state,
    status: 'ended',
    failure: event.failure,
    forgetToken: event.failure.forgetToken,
  }),
  closed: (state, event) => ({
    ...state,
    status: 'ended',
    end: event.reason === 'left' ? 'left' : 'closed',
    forgetToken: event.reason === 'left',
  }),
};

export { PLAY_REDUCERS };
