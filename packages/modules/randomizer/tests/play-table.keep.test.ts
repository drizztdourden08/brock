/* @layer core @kind test */
import { describe, expect, it, vi } from 'vitest';
import { createLobbyIdentity } from '../src/archipelago/lobby';
import type { PlayEvent, PlayJoinDeps } from '../src/archipelago/lobby';
import { createRace, until } from './play-race.fixture';
import type { Json } from './play-socket.fixture';

const SWALLOWED = ['event.append', 'table.keeper', 'relay.send', 'round.end'];

const joined = async (deps: PlayJoinDeps = {}) => {
  const race = createRace({ intercept: (message) => SWALLOWED.includes(message.type) });
  const lobby = await race.open();
  const host = race.join(lobby, 'Host', { hostToken: lobby.hostToken }, deps);
  await until(host, (state) => state.status === 'joined');
  return { race, host };
};

const row = (number: number) => ({ number, from: 'm1', at: 1, kind: 'found', body: { number } });

const entry = (number: number): Json => ({ type: 'event.entry', ...row(number) });

describe('the event table', { tags: ['critical'] }, () => {
  it('merges a live entry, the replay and a duplicate in order', async () => {
    const { race, host } = await joined();
    race.sockets.last().inject({ type: 'table.state', kinds: ['*'], count: 3 });
    race.sockets.last().inject(entry(3));
    race.sockets.last().inject({ type: 'event.table', entries: [row(1), row(2), row(3)], done: true });
    race.sockets.last().inject(entry(2));
    race.sockets.last().inject(entry(4));
    const state = await until(host, (current) => current.table?.events.length === 4);
    expect(state.table?.events.map((event) => event.number)).toEqual([1, 2, 3, 4]);
    expect(state.table).toMatchObject({ keeper: null, kinds: ['*'], ready: true });
    expect(state.table?.events[0]).toEqual(row(1));
    host.close();
  });

  it('signs a round message and leaves an append and a relay unsigned', async () => {
    const identity = await createLobbyIdentity({ read: () => Promise.resolve(null), write: () => Promise.resolve() });
    const { race, host } = await joined({ identity });
    expect(host.table.append('found', { at: 'é'.repeat(8192) })).toBe(false);
    expect(host.table.append('found', { at: 'cave' })).toBe(true);
    expect(host.relay.send(new Uint8Array([1, 2, 3]))).toBe(true);
    expect(host.seek.end()).toBe(true);
    await vi.waitFor(() => expect(race.sockets.sent('round.end')).toHaveLength(1));
    expect(race.sockets.sent('round.end')[0]).toHaveProperty('sig');
    expect(race.sockets.sent('round.end')[0]).toHaveProperty('counter');
    const unsigned = [...race.sockets.sent('event.append'), ...race.sockets.sent('relay.send')];
    expect(unsigned).toHaveLength(2);
    for (const message of unsigned) {
      expect(message).not.toHaveProperty('sig');
      expect(message).not.toHaveProperty('counter');
    }
    host.close();
  });

  it('carries relayed bytes and holds to the size and the byte budget', async () => {
    let clock = 1000;
    const { race, host } = await joined({ now: () => clock });
    const events: PlayEvent[] = [];
    host.subscribe((event) => events.push(event));
    expect(host.relay.send(new Uint8Array(49153))).toBe(false);
    expect(host.relay.send(new Uint8Array(49152).fill(7))).toBe(true);
    expect(host.relay.send(new Uint8Array([1]))).toBe(false);
    clock += 1000;
    expect(host.relay.send(new Uint8Array([1, 2, 3]), 'm2')).toBe(true);
    await vi.waitFor(() => expect(race.sockets.sent('relay.send')).toHaveLength(2));
    const sent = race.sockets.sent('relay.send')[1];
    race.sockets.last().inject({ type: 'relay.message', from: 'm2', data: sent?.data });
    await vi.waitFor(() => expect(events.find((event) => event.type === 'relay')).toEqual(
      { type: 'relay', from: 'm2', to: null, data: new Uint8Array([1, 2, 3]) },
    ));
    host.close();
  });
});
