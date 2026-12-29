/* @layer core @kind logic */
import type { ClientMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import type { CreateSocket } from '../../socket/socket-link.type';
import type { LobbyLink, LobbyLinkHandlers } from './lobby-link.type';
import { openWireLink } from './open-wire-link';

const openLobbyLink = (server: string, createSocket: CreateSocket, handlers: LobbyLinkHandlers): LobbyLink =>
  openWireLink<ClientMessage>(server, createSocket, handlers);

export { openLobbyLink };
