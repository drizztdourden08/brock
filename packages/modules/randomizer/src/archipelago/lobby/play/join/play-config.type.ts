/* @layer core @kind types */
import type { BuildChallenge, ClientInfo, GameRef, LobbyRef, SharedSetup } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { CreateSocket } from '../../../socket/socket-link.type';
import type { LobbyIdentity } from '../identity/lobby-identity.type';

type PlayJoinConfig = {
  server: string;
  lobby: LobbyRef;
  hostToken?: string;
  client: ClientInfo;
  displayName: string;
  game: GameRef;
  buildCode: string;
  archipelago?: { version: string };
  token?: string | null;
  capabilities?: string[];
  androidKey?: boolean;
  setupData?: Uint8Array;
};

type PlaySetupProblem = { message: Text; field?: string };

type PlayBuildAnswer = { hash: string } | { chain: string[] };

type PlayJoinDeps = {
  createSocket?: CreateSocket;
  maxReconnects?: number;
  now?: () => number;
  identity?: LobbyIdentity;
  checkSetup?: (setup: SharedSetup, data: Uint8Array | null) => Promise<PlaySetupProblem | null>;
  answerBuild?: (challenge: BuildChallenge) => Promise<PlayBuildAnswer>;
};

export type { PlayBuildAnswer, PlayJoinConfig, PlayJoinDeps, PlaySetupProblem };
