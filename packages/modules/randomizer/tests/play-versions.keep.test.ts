/* @layer core @kind test */
import { describe, expect, it, vi } from 'vitest';
import { joinLobby, lobbyBrowse, lobbyInfo, sha256Hex } from '../src/archipelago/lobby';
import { createFakeSocketFactory } from './fake-socket.fixture';
import type { FakeSocketFactory } from './fake-socket.fixture';

const CLIENT = { id: 'relic-of-the-past', name: 'Relic of the Past', version: '0.22.0', platform: { os: 'windows', arch: 'x64' } } as const;

const firstOffer = async (factory: FakeSocketFactory): Promise<unknown> => {
  await vi.waitFor(() => factory.last());
  factory.last().open();
  const [first] = factory.sentPackets() as { type: string; protocol: { versions: number[] } }[];
  return first?.protocol.versions;
};

describe('the version 1 client', { tags: ['critical'] }, () => {
  it('offers only version 1 when it asks for info or browses', async () => {
    const info = createFakeSocketFactory();
    void lobbyInfo('race.test', { code: 'K7QM-4XT2' }, { createSocket: info.createSocket });
    expect(await firstOffer(info)).toEqual([1]);
    info.last().drop();
    const browse = createFakeSocketFactory();
    void lobbyBrowse('race.test', { createSocket: browse.createSocket });
    expect(await firstOffer(browse)).toEqual([1]);
    browse.last().drop();
  });

  it('offers only version 1 in its hello', async () => {
    const factory = createFakeSocketFactory();
    const bytes = new Uint8Array([1]);
    const session = joinLobby({
      server: 'race.test',
      lobby: { code: 'K7QM-4XT2' },
      client: CLIENT,
      archipelagoVersion: '0.6.5',
      world: { worldVersion: '1.0.0', bytes, sha256: await sha256Hex(bytes), size: 1, game: 'Toy', module: 'toy' },
      slots: [{ name: 'Player', yaml: 'game: Toy' }],
    }, { createSocket: factory.createSocket });
    expect(await firstOffer(factory)).toEqual([1]);
    session.close();
  });
});
