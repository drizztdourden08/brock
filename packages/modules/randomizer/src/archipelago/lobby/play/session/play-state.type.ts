/* @layer core @kind types */
import type {
  LobbyKind,
  PlaceFound,
  PlayLobbyPhase,
  PlayLobbyProgress,
  PlayStateMember,
  RaceResults,
  RoundResults,
  RoundState,
  SharedSetup,
  StandingRow,
  StandingsVisibility,
} from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyFailure, LobbyProblem } from '../../failure';
import type { GenerationFailure, LobbyRoomStatus, LobbyStart } from '../../session/lobby-state.type';
import type { PlaySetupProblem } from '../join/play-config.type';
import type { PlayTable } from '../table/play-table.type';

type PlayStatus = 'connecting' | 'joined' | 'reconnecting' | 'ended';

type PlayEnd = 'left' | 'closed' | 'removed' | 'refused';

type PlayClock = { offset: number; roundTrip: number };

type PlayStart = { at: number; localAt: number; countdownMs: number; visibility: StandingsVisibility };

type PlaySetupCheck =
  | { status: 'none' }
  | { status: 'checking' }
  | { status: 'ok' }
  | { status: 'failed'; problem: PlaySetupProblem };

type PlayOwnResult = { kind: 'finished'; timeMs: number; runHash: string } | { kind: 'forfeit' };

type PlayProgress = Omit<PlayLobbyProgress, 'type'>;

type PlayState = {
  status: PlayStatus;
  token: string | null;
  memberId: string | null;
  resumed: boolean;
  isHost: boolean;
  lobby: (LobbyKind & { id: string; name: string }) | null;
  phase: PlayLobbyPhase | null;
  members: PlayStateMember[];
  lateJoin: boolean;
  setup: SharedSetup | null;
  setupCheck: PlaySetupCheck;
  clock: PlayClock | null;
  start: PlayStart | null;
  progress: PlayProgress | null;
  generationFailure: GenerationFailure | null;
  started: LobbyStart | null;
  room: LobbyRoomStatus | null;
  standings: StandingRow[];
  results: RaceResults | null;
  result: PlayOwnResult | null;
  round: RoundState | null;
  roundResults: RoundResults | null;
  foundPlaces: PlaceFound[];
  table: PlayTable | null;
  problem: LobbyProblem | null;
  failure: LobbyFailure | null;
  end: PlayEnd | null;
  forgetToken: boolean;
};

export type { PlayClock, PlayEnd, PlayOwnResult, PlayProgress, PlaySetupCheck, PlayStart, PlayState, PlayStatus };
