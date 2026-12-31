/* @layer core @kind test */
import { describe, expect, it } from 'vitest';
import type { SlotReading } from '../src/archipelago';
import type { ArchipelagoGame } from '../src/contract/archipelago-game.type';
import { onlineGate } from '../src/session/online/online-gate';
import { createFakeSocketFactory } from './fake-socket.fixture';

const REASON = 'This room needs world 2.';
const config = { enabled: true, seed: '', mode: 'online' as const, options: {}, serverUrl: 'localhost:38281', slotName: 'Me' };
const connected = { cmd: 'Connected', team: 0, slot: 1, checked_locations: [], missing_locations: [], slot_data: {} };

const openGate = (reading: SlotReading<unknown>) => {
  const sockets = createFakeSocketFactory();
  const ap: ArchipelagoGame<unknown, unknown> = {
    name: 'Toy',
    locationKeyOf: () => null,
    locationIdOf: () => null,
    slot: () => reading,
    receivedAction: () => null,
    createSocket: sockets.createSocket,
  };
  return { sockets, gate: onlineGate({ ap, profileId: 'p1', config, log: () => undefined }) };
};

describe('start gate of an online profile', { tags: ['critical'] }, () => {
  it('stops the start with the reason of the game', async () => {
    const { sockets, gate } = openGate({ kind: 'version', message: REASON });
    sockets.last().receive([{ cmd: 'RoomInfo', games: ['Toy'] }, connected]);
    expect(await gate).toEqual({ blocked: REASON });
  });

  it('starts when the game accepts the slot', async () => {
    const { sockets, gate } = openGate({ kind: 'ok', deathLink: false, placement: () => null });
    sockets.last().receive([{ cmd: 'RoomInfo', games: ['Toy'] }, connected]);
    expect(await gate).toMatchObject({ profileId: 'p1', mode: 'online' });
  });

  it('starts when the server does not answer, so the session can keep trying', async () => {
    const { sockets, gate } = openGate({ kind: 'malformed' });
    sockets.last().drop();
    expect(await gate).toMatchObject({ profileId: 'p1', mode: 'online' });
  });
});
