/* @layer renderer-shell @kind logic */
import { nativePlugin } from '@drizztdourden08/brock-core';
import type { RandomizerLobbySocketApi } from '../../../ipc/randomizer-host-api.type';
import { LOBBY_SOCKET_PLUGIN } from './android/android-lobby-socket.constants';
import type { BrockLobbySocketPlugin } from './android/android-lobby-socket.type';
import { createAndroidLobbySocketApi } from './android/create-android-lobby-socket-api';
import { randomizerApi } from './randomizer-api';

const lobbySocketApi = (): RandomizerLobbySocketApi | null => {
  const host = randomizerApi();
  if (host !== null) return host.lobbySocket;
  const plugin = nativePlugin<BrockLobbySocketPlugin>(LOBBY_SOCKET_PLUGIN);
  return plugin === null ? null : createAndroidLobbySocketApi(plugin);
};

export { lobbySocketApi };
