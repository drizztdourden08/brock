/* @layer core @kind logic */
import type { PlayState } from './play-state.type';

const initialPlayState = (token: string | null): PlayState => ({
  status: 'connecting',
  token,
  memberId: null,
  resumed: false,
  isHost: false,
  lobby: null,
  phase: null,
  members: [],
  lateJoin: false,
  setup: null,
  setupCheck: { status: 'none' },
  clock: null,
  start: null,
  progress: null,
  generationFailure: null,
  started: null,
  room: null,
  standings: [],
  results: null,
  result: null,
  round: null,
  roundResults: null,
  foundPlaces: [],
  table: null,
  problem: null,
  failure: null,
  end: null,
  forgetToken: false,
});

export { initialPlayState };
