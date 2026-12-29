/* @layer core @kind types */
import type {
  MemberAdmission,
  PlayLobbyState,
  PlayWelcome,
  RaceResults,
  RaceStandings,
  RaceStart,
  SharedSetup,
} from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyFailure, LobbyProblem } from '../../failure';
import type { PlayClock, PlayOwnResult, PlaySetupCheck } from './play-state.type';

type PlayEvent =
  | { type: 'connected'; url: string }
  | { type: 'welcome'; welcome: PlayWelcome }
  | { type: 'lobby-state'; lobbyState: PlayLobbyState }
  | { type: 'setup'; setup: SharedSetup }
  | { type: 'setup-check'; check: PlaySetupCheck }
  | { type: 'clock'; clock: PlayClock }
  | { type: 'race-start'; start: RaceStart }
  | { type: 'standings'; standings: RaceStandings }
  | { type: 'results'; results: RaceResults }
  | { type: 'result'; result: PlayOwnResult }
  | { type: 'admission'; state: MemberAdmission; reason: string | null }
  | { type: 'problem'; problem: LobbyProblem }
  | { type: 'reconnecting'; attempt: number; delayMs: number }
  | { type: 'failed'; failure: LobbyFailure }
  | { type: 'closed'; reason: 'left' | 'caller' };

export type { PlayEvent };
