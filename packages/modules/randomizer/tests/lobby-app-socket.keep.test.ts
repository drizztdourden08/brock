/* @layer renderer-shell @kind test */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { CreateSocket } from '../src/archipelago';
import type { LobbyRef } from '../src/archipelago/lobby';
import type { ArchipeliaGame } from '../src/contract/archipelia-game.type';
import type { RandomizerGame } from '../src/contract/randomizer-game.type';
import { browseLobbies } from '../src/renderer/archipelia/browse/browse-lobbies';
import { checkLobby } from '../src/renderer/archipelia/check/check-lobby';
import { startJoin } from '../src/renderer/archipelia/join/start-join';
import { useRandomizerGameStore } from '../src/renderer/game-registry/behavior/useRandomizerGameStore';
import { createFakeSocketFactory } from './fake-socket.fixture';
import type { FakeSocketFactory } from './fake-socket.fixture';

const main = vi.hoisted((): { urls: string[] } => ({ urls: [] }));

vi.mock('../src/renderer/archipelia/socket/create-main-socket', () => ({
  createMainSocket: (url: string) => {
    main.urls.push(url);
    return { send: () => undefined, close: () => undefined, onOpen: () => undefined, onMessage: () => undefined, onClose: (f: () => void) => { setTimeout(f, 0); } };
  },
}));
vi.mock('../src/renderer/archipelia/world-package/load-builds-index', () => ({
  loadBuildsIndex: () => Promise.resolve({ builds: [{ archipelagoVersion: '0.6.8', sha256: 'ab', size: 1 }] }),
}));
vi.mock('../src/renderer/archipelia/world-package/world-package-for', () => ({ worldPackageFor: () => Promise.resolve(new ArrayBuffer(1)) }));
vi.mock('../src/renderer/archipelia/world-package/world-bundle-for', () => ({ worldBundleFor: () => Promise.resolve(null) }));
vi.mock('../src/renderer/archipelia/client-info/client-info-of', () => ({
  clientInfoOf: () => Promise.resolve({ id: 'toy', name: 'Toy', version: '1.0.0', platform: 'windows-x64' }),
}));

const SERVER = 'lobby.example.org';
const CODE: LobbyRef = { code: 'K7QM-4XT2' };
const PICKED: LobbyRef = { joinToken: 'join-token-1' };

const register = (lobbySocketFor?: ArchipeliaGame['lobbySocketFor']): void => {
  const archipelia: ArchipeliaGame = {
    module: 'toy', worldVersion: '1.0.0', client: { shortName: 'Toy' } as ArchipeliaGame['client'],
    playerFile: () => ({ slotName: 'Player', yaml: 'name: Player' }),
    ...(lobbySocketFor === undefined ? {} : { lobbySocketFor }),
  };
  useRandomizerGameStore.getState().register({ id: 'toy', archipelago: { name: 'Toy Game', archipelia } } as RandomizerGame<unknown>);
};

const droppingSocketOf = (app: FakeSocketFactory): CreateSocket => (url) => {
  const socket = app.createSocket(url);
  setTimeout(() => app.last().drop(), 0);
  return socket;
};

const join = (lobby: LobbyRef) => startJoin({ server: SERVER, lobby, ap: '0.6.8', config: { mode: 'online', seed: '', options: {} } });

describe('the lobby socket of the app', { tags: ['critical'] }, () => {
  beforeEach(() => { main.urls = []; });
  afterEach(() => useRandomizerGameStore.setState({ game: null }));

  it('opens the check, the search and the join, and gets the lobby code', async () => {
    const codes: (string | null)[] = [];
    const app = createFakeSocketFactory();
    register((code) => {
      codes.push(code);
      return droppingSocketOf(app);
    });
    expect((await checkLobby(SERVER, CODE)).kind).toBe('error');
    expect(await browseLobbies([SERVER])).toEqual([]);
    const joined = await join(PICKED);
    if ('session' in joined) joined.session.close();
    expect(codes).toEqual(['K7QM-4XT2', null, null]);
    expect(app.sockets.length).toBeGreaterThanOrEqual(3);
    expect(main.urls).toEqual([]);
  });

  it('is the one of Brock when the app gives none', async () => {
    register();
    expect((await checkLobby(SERVER, CODE)).kind).toBe('error');
    const joined = await join(CODE);
    if ('session' in joined) joined.session.close();
    expect(main.urls.length).toBeGreaterThanOrEqual(2);
  });

  it('lets the app say why the server was not reached', async () => {
    register();
    const { game } = useRandomizerGameStore.getState();
    const archipelia = game?.archipelago?.archipelia;
    if (archipelia === undefined) throw new Error('no game');
    let own: string | null = 'This is not the host of this lobby.';
    archipelia.unreachableText = () => own;
    expect(await checkLobby(SERVER, CODE)).toMatchObject({ kind: 'error', text: 'This is not the host of this lobby.' });
    own = null;
    expect(await checkLobby(SERVER, CODE)).not.toMatchObject({ text: 'This is not the host of this lobby.' });
  });

  it('searches without a registered game', async () => {
    expect(await browseLobbies([SERVER])).toEqual([]);
    expect(main.urls[0]).toContain(SERVER);
  });
});
