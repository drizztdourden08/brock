/* @layer core @kind logic */
import { PROTOCOL_NAME } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyOpen } from '@drizztdourden08/archipelia-lobby-protocol';
import { PLAY_PROTOCOL_VERSIONS } from '../../lobby.constants';
import type { PlayOpenConfig } from './open-play-lobby.type';

const buildOpenMessage = (config: PlayOpenConfig, seq: number): LobbyOpen => {
  const { setup, password, name, play, room, listed, builds } = config;
  const lobby: LobbyOpen['lobby'] = { name, play, room };
  if (listed !== undefined) lobby.listed = listed;
  if (builds !== undefined) lobby.builds = builds;
  return {
    type: 'lobby.open',
    seq,
    protocol: { name: PROTOCOL_NAME, versions: PLAY_PROTOCOL_VERSIONS },
    lobby,
    setup,
    access: password === undefined ? {} : { password },
  };
};

export { buildOpenMessage };
