/* @layer core @kind types */
import type { PlayClientMessage, PlayServerMessage, ProtocolMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import type { CreateSocket } from '../../socket/socket-link.type';
import type { LobbyFailure } from '../failure';

type LobbyRequestDeps = {
  createSocket?: CreateSocket;
  timeoutMs?: number;
  protocolVersions?: number[];
};

type ProtocolOffer = { name: string; versions: number[] };

interface LobbyRequestSpec<R, In extends ProtocolMessage | PlayServerMessage = ProtocolMessage> {
  server: string;
  deps: LobbyRequestDeps;
  version?: number;
  build: (seq: number, protocol: ProtocolOffer) => ProtocolMessage | PlayClientMessage;
  pick: (message: In) => R | null;
  failed: (failure: LobbyFailure) => R;
}

export type { LobbyRequestSpec };
