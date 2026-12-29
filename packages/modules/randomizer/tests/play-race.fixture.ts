/* @layer core @kind test */
import type { AccessSettings } from '@drizztdourden08/archipelia-lobby-protocol';
import { createRaceServer } from '@drizztdourden08/archipelia-lobby-protocol/testing';
import { joinPlayLobby, openPlayLobby } from '../src/archipelago/lobby';
import type {
  PlayJoinConfig,
  PlayJoinDeps,
  PlayLobbyRef,
  PlayOpenConfig,
  PlaySession,
  PlayState,
} from '../src/archipelago/lobby';
import { createRaceSockets } from './play-socket.fixture';
import type { Hooks } from './play-socket.fixture';

const SERVER = 'race.test';
const GAME = { id: 'relic-of-the-past', version: '0.22.0' };
const RUN_HASH = 'a'.repeat(64);

const openConfig = (change: Partial<PlayOpenConfig> = {}): PlayOpenConfig => ({
  server: SERVER,
  name: 'Sunday race',
  play: 'race',
  room: 'self',
  setup: { game: GAME, play: 'race', options: [{ name: 'goal', value: 'any' }], facts: [] },
  ...change,
});

const ANYBODY: AccessSettings = { mode: 'anybody', allow: [], deny: [] };

const createRace = (hooks: Hooks = {}, access: AccessSettings = ANYBODY) => {
  const server = createRaceServer({ access });
  const sockets = createRaceSockets(server, hooks);
  const open = async (change: Partial<PlayOpenConfig> = {}): Promise<PlayLobbyRef> => {
    const result = await openPlayLobby(openConfig(change), { createSocket: sockets.createSocket });
    if (!result.ok) throw new Error(result.failure.code);
    return result.lobby;
  };
  const join = (
    lobby: PlayLobbyRef,
    name: string,
    config: Partial<PlayJoinConfig> = {},
    deps: PlayJoinDeps = {},
  ): PlaySession => joinPlayLobby({
    server: SERVER,
    lobby: { joinToken: lobby.joinToken },
    client: { id: GAME.id, name: 'Relic of the Past', version: GAME.version, platform: { os: 'windows', arch: 'x64' } },
    displayName: name,
    game: GAME,
    buildCode: 'c44b2c1',
    ...config,
  }, { createSocket: sockets.createSocket, ...deps });
  return { server, sockets, open, join };
};

const until = (session: PlaySession, wanted: (state: PlayState) => boolean): Promise<PlayState> =>
  new Promise((resolve) => {
    if (wanted(session.state)) {
      resolve(session.state);
      return;
    }
    const stop = session.subscribe((_event, state) => {
      if (!wanted(state)) return;
      stop();
      resolve(state);
    });
  });

const readyToStart = (state: PlayState): boolean => state.setupCheck.status === 'ok' && state.clock !== null;

export { RUN_HASH, createRace, openConfig, readyToStart, until };
