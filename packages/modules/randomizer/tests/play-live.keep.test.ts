/* @layer core @kind test */
import { describe, expect, it, vi } from 'vitest';
import type { PlayEvent } from '../src/archipelago/lobby';
import { createRace, until } from './play-race.fixture';

const SWALLOWED = ['live.send', 'picture.send'];

const joined = async (now: () => number) => {
  const race = createRace({ intercept: (message) => SWALLOWED.includes(message.type) });
  const lobby = await race.open();
  const host = race.join(lobby, 'Host', { hostToken: lobby.hostToken }, { now });
  await until(host, (state) => state.status === 'joined');
  return { race, host };
};

describe('live frames and pictures', { tags: ['critical'] }, () => {
  it('carries bytes both ways and leaves the state alone', async () => {
    const { race, host } = await joined(() => 1000);
    const events: PlayEvent[] = [];
    host.subscribe((event) => events.push(event));
    expect(host.live.send(new Uint8Array([1, 2, 3]), 'cave')).toBe(true);
    expect(host.pictures.send({ mime: 'image/png', data: new Uint8Array([4, 5, 6]) })).toBe(true);
    await vi.waitFor(() => expect(race.sockets.sent('picture.send')).toHaveLength(1));
    const data = race.sockets.sent('live.send')[0]?.data;
    const before = host.state;
    race.sockets.last().inject({ type: 'live.frame', from: 'm2', data });
    await vi.waitFor(() => expect(events.find((event) => event.type === 'live')).toEqual(
      { type: 'live', from: 'm2', place: null, data: new Uint8Array([1, 2, 3]) },
    ));
    expect(host.state).toBe(before);
    const shown = race.sockets.sent('picture.send')[0]?.data;
    race.sockets.last().inject({ type: 'picture.show', from: 'm2', at: 1, mime: 'image/png', data: shown });
    await vi.waitFor(() => expect(events.find((event) => event.type === 'picture')).toEqual(
      { type: 'picture', from: 'm2', at: 1, mime: 'image/png', data: new Uint8Array([4, 5, 6]) },
    ));
    host.close();
  });

  it('holds to the byte limits and the rates', async () => {
    let clock = 1000;
    const { host } = await joined(() => clock);
    const frame = new Uint8Array([1, 2, 3]);
    const picture = { mime: 'image/png' as const, data: frame };
    expect(host.live.send(new Uint8Array(513))).toBe(false);
    expect(host.pictures.send({ ...picture, data: new Uint8Array(20481) })).toBe(false);
    const sent = Array.from({ length: 30 }, () => host.live.send(frame));
    expect(sent.every(Boolean)).toBe(true);
    expect(host.live.send(frame)).toBe(false);
    expect(host.pictures.send(picture)).toBe(true);
    expect(host.pictures.send(picture)).toBe(false);
    clock += 1000;
    expect(host.live.send(frame)).toBe(true);
    expect(host.pictures.send(picture)).toBe(true);
    host.close();
  });
});
