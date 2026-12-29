/* @layer renderer-shell @kind logic */
import { listenNative } from '@drizztdourden08/brock-core';
import type { LobbySocketEvent } from '../../../../ipc/lobby-socket-event.type';
import type { RandomizerLobbySocketApi } from '../../../../ipc/randomizer-host-api.type';
import { LOBBY_SOCKET_EVENT } from './android-lobby-socket.constants';
import type { BrockLobbySocketPlugin } from './android-lobby-socket.type';

const createAndroidLobbySocketApi = (plugin: BrockLobbySocketPlugin): RandomizerLobbySocketApi => ({
  open: (id, url) => plugin.open({ id, url }),
  send: (id, data) => plugin.send({ id, data }),
  close: (id) => plugin.close({ id }),
  onEvent: (listener) => listenNative<LobbySocketEvent>(plugin, LOBBY_SOCKET_EVENT, listener),
});

export { createAndroidLobbySocketApi };
