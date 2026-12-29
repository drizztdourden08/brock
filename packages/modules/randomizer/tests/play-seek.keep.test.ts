/* @layer core @kind test */
import { describe, expect, it, vi } from 'vitest';
import { createRace, until } from './play-race.fixture';
import type { Json } from './play-socket.fixture';

const SWALLOWED = ['round.begin', 'table.keeper', 'place.seal', 'seek.found'];

const joined = async () => {
  const race = createRace({ intercept: (message) => SWALLOWED.includes(message.type) });
  const lobby = await race.open();
  const host = race.join(lobby, 'Host', { hostToken: lobby.hostToken });
  await until(host, (state) => state.status === 'joined');
  return { race, lobby, host };
};

const round = (number: number): Json => ({
  type: 'round.state',
  round: number,
  phase: 'hiding',
  hiders: ['m1'],
  seekers: ['m2'],
  startedAt: 1,
  hideEndsAt: 2,
  committed: [],
  claims: [],
});

describe('hide and seek', { tags: ['critical'] }, () => {
  it('sends the round number and nothing without a round', async () => {
    const { race, host } = await joined();
    expect(host.seek.seal({ place: 'cave' })).toBe(false);
    expect(host.seek.found({ hider: 'm1' })).toBe(false);
    race.sockets.last().inject(round(2));
    await until(host, (state) => state.round !== null);
    expect(host.seek.seal({ place: 'cave' })).toBe(true);
    expect(host.seek.found({ hider: 'm1' })).toBe(true);
    await vi.waitFor(() => expect(race.sockets.sent('seek.found')).toHaveLength(1));
    expect(race.sockets.sent('place.seal')[0]).toMatchObject({ round: 2, place: 'cave' });
    expect(race.sockets.sent('seek.found')[0]).toMatchObject({ round: 2, hider: 'm1' });
    expect(race.sockets.sent('seek.found')[0]).not.toHaveProperty('place');
    host.close();
  });

  it('sends the coordinates and the done flag, and refuses a broken number', async () => {
    const { race, host } = await joined();
    race.sockets.last().inject(round(1));
    await until(host, (state) => state.round !== null);
    expect(host.seek.seal({ place: 'cave', x: Number.NaN, y: 1 })).toBe(false);
    expect(host.seek.seal({ place: 'cave', x: 4, y: -2.5, done: true })).toBe(true);
    expect(host.seek.found({ hider: 'm1', place: 'cave', x: 0, y: 0 })).toBe(true);
    await vi.waitFor(() => expect(race.sockets.sent('seek.found')).toHaveLength(1));
    expect(race.sockets.sent('place.seal')).toHaveLength(1);
    expect(race.sockets.sent('place.seal')[0]).toMatchObject({ place: 'cave', x: 4, y: -2.5, done: true });
    expect(race.sockets.sent('seek.found')[0]).toMatchObject({ place: 'cave', x: 0, y: 0 });
    host.close();
  });

  it('forgets the found places on the next round', async () => {
    const { race, host } = await joined();
    race.sockets.last().inject(round(1));
    race.sockets.last().inject({ type: 'place.found', round: 1, hider: 'm1', place: 'cave' });
    race.sockets.last().inject(round(1));
    const found = await until(host, (state) => state.foundPlaces.length === 1);
    expect(found.round?.round).toBe(1);
    race.sockets.last().inject(round(2));
    const next = await until(host, (state) => state.round?.round === 2);
    expect(next.foundPlaces).toEqual([]);
    host.close();
  });

  it('keeps the host tools from a guest', async () => {
    const { race, lobby, host } = await joined();
    const guest = race.join(lobby, 'Guest');
    await until(guest, (state) => state.status === 'joined');
    expect(guest.seek.begin({ hideMs: 1000 })).toBe(false);
    expect(guest.table.setKeeper({ kinds: [] })).toBe(false);
    expect(host.seek.begin({ hideMs: 1000 })).toBe(true);
    host.close();
    guest.close();
  });
});
