/* @layer core @kind logic */
import { DEFAULT_LIMITS, PROTOCOL_VERSION, decodeMessage, encodeMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import type { ProtocolMessage, UnknownMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import type { CreateSocket } from '../../socket/socket-link.type';
import { openSocketLink } from '../../socket/socket-link';
import { lobbyUrlCandidates } from '../address/lobby-url-candidates';
import type { LobbyLink, LobbyLinkHandlers } from './lobby-link.type';

const openWireLink = <M extends ProtocolMessage | UnknownMessage>(
  server: string,
  createSocket: CreateSocket,
  handlers: LobbyLinkHandlers,
  version: number = PROTOCOL_VERSION,
): LobbyLink<M> => {
  let maxBytes = DEFAULT_LIMITS.maxMessageBytes;
  let seq = 0;
  const socket = openSocketLink(lobbyUrlCandidates(server), createSocket, {
    onOpen: handlers.onOpen,
    onMessage: (text) => handlers.onMessage(decodeMessage(text, { direction: 's2c', maxBytes, version })),
    onClose: handlers.onClose,
  });
  return {
    send: (message) => socket.send(encodeMessage(message, maxBytes)),
    sendText: (raw) => socket.send(raw),
    nextSeq: () => {
      seq += 1;
      return seq;
    },
    setMaxBytes: (bytes) => {
      maxBytes = bytes;
    },
    close: () => {
      socket.close();
    },
  };
};

export { openWireLink };
