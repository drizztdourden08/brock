/* @layer core @kind types */
import type {
  EventRow,
  MemberAdmission,
  PictureMime,
  PlaceFound,
  PlayLobbyState,
  PlayWelcome,
  RaceResults,
  RaceStandings,
  RaceStart,
  RoundResults,
  RoundState,
  SharedSetup,
} from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyFailure, LobbyProblem } from '../../failure';
import type { PlayTable } from '../table/play-table.type';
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
  | { type: 'round'; round: RoundState }
  | { type: 'round-results'; results: RoundResults }
  | { type: 'place-found'; found: PlaceFound }
  | { type: 'table'; table: PlayTable }
  | { type: 'table-event'; event: EventRow }
  | { type: 'relay'; from: string; to: string | null; data: Uint8Array }
  | { type: 'live'; from: string; place: string | null; data: Uint8Array }
  | { type: 'picture'; from: string; at: number; mime: PictureMime; data: Uint8Array; width?: number; height?: number }
  | { type: 'admission'; state: MemberAdmission; reason: string | null }
  | { type: 'problem'; problem: LobbyProblem }
  | { type: 'reconnecting'; attempt: number; delayMs: number }
  | { type: 'failed'; failure: LobbyFailure }
  | { type: 'closed'; reason: 'left' | 'caller' };

export type { PlayEvent };
