/* @layer core @kind types */
import type {
  EngineRef,
  LobbyPhase,
  MemberAdmission,
  RoomState,
  RoomTls,
  StartedFile,
  StateSlot,
  TrustLevel,
  UploadKind,
  Welcome,
} from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyFailure, LobbyProblem } from '../failure';

type LobbyStatus =
  | 'connecting'
  | 'uploading'
  | 'pending'
  | 'approved'
  | 'generating'
  | 'started'
  | 'refused'
  | 'removed'
  | 'failed'
  | 'closed';

type UploadProgress = { sha256: string; kind: UploadKind; size: number; sent: number; done: boolean };

type StartedRoom = {
  address: string;
  host: string;
  port: number;
  tls: RoomTls;
  password?: string;
  roomUrl?: string;
  localAddress?: string;
};

type StartedSlot = { name: string; game: string; team: number; files: StartedFile[] };

type LobbyStart = { seed: string; engine: EngineRef; room: StartedRoom; slots: StartedSlot[] };

type LobbyProgress = { phase: LobbyPhase; step: string; fraction: number };

type GenerationFailure = { stage: string; message: string };

type LobbyRoomStatus = { state: RoomState; address: string | null };

type LobbyEnd = 'refused' | 'removed' | 'closed';

type LobbyJoinState = {
  status: LobbyStatus;
  token: string | null;
  memberId: string | null;
  resumed: boolean;
  trust: TrustLevel | null;
  admission: MemberAdmission | null;
  admissionReason: string | null;
  lobby: Welcome['lobby'] | null;
  phase: LobbyPhase | null;
  uploads: UploadProgress[];
  uploadsDone: boolean;
  slots: StateSlot[];
  others: { approved: number; pending: number } | null;
  ready: boolean;
  progress: LobbyProgress | null;
  generationFailure: GenerationFailure | null;
  started: LobbyStart | null;
  room: LobbyRoomStatus | null;
  problem: LobbyProblem | null;
  failure: LobbyFailure | null;
  reconnecting: boolean;
  end: LobbyEnd | null;
  forgetToken: boolean;
};

export type {
  GenerationFailure,
  LobbyEnd,
  LobbyJoinState,
  LobbyProgress,
  LobbyRoomStatus,
  LobbyStart,
  LobbyStatus,
  StartedRoom,
  StartedSlot,
  UploadProgress,
};
