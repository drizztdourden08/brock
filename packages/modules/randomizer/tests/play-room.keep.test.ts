/* @layer core @kind test */
import { describe, expect, it } from 'vitest';
import type { PlayEvent, PlayJoinConfig } from '../src/archipelago/lobby';
import { createRace, until } from './play-race.fixture';

const ROOM = { address: 'play.test:38281', host: 'play.test', port: 38281, tls: 'yes', password: 'swordfish' };

const STARTED = {
  type: 'lobby.started',
  seed: '4242',
  engine: { ap: '0.6.8' },
  room: ROOM,
  slots: [{ name: 'Racer', game: 'Relic of the Past', team: 0, files: [] }],
};

const joined = async (config: Partial<PlayJoinConfig> = {}) => {
  const race = createRace();
  const lobby = await race.open();
  const host = race.join(lobby, 'Host', { hostToken: lobby.hostToken, ...config });
  await until(host, (state) => state.status === 'joined' && state.phase === 'open' && state.members.length === 1);
  const events: PlayEvent[] = [];
  host.subscribe((event) => events.push(event));
  return { race, host, events };
};

describe('an Archipelago race room', { tags: ['critical'] }, () => {
  it('hands on the address, the slot and the password, then each room change', async () => {
    const { race, host, events } = await joined();
    race.sockets.last().inject({ type: 'lobby.progress', phase: 'generating', step: 'generate', fraction: 0.5 });
    expect((await until(host, (state) => state.progress !== null)).progress?.fraction).toBe(0.5);
    race.sockets.last().inject(STARTED);
    const state = await until(host, (current) => current.started !== null);
    expect(state.started).toEqual({ seed: '4242', engine: STARTED.engine, room: ROOM, slots: STARTED.slots });
    expect(state).toMatchObject({ progress: null, room: { state: 'hosting', address: ROOM.address } });
    race.sockets.last().inject({ type: 'room.status', state: 'stopped' });
    const stopped = await until(host, (current) => current.room?.state === 'stopped');
    expect(stopped.started?.slots[0]?.name).toBe('Racer');
    expect(events.map((event) => event.type)).toEqual(expect.arrayContaining(['progress', 'started', 'room']));
    host.close();
  });

  it('reports a failed generation and forgets the room when the lobby opens again', async () => {
    const { race, host } = await joined();
    race.sockets.last().inject(STARTED);
    race.sockets.last().inject({ type: 'lobby.failed', stage: 'generate', message: 'No room was made.' });
    const failed = await until(host, (state) => state.generationFailure !== null);
    expect(failed.generationFailure).toEqual({ stage: 'generate', message: 'No room was made.' });
    const opened = { type: 'lobby.state', rev: 99, phase: 'open', play: 'race', room: 'archipelago', members: failed.members };
    race.sockets.last().inject(opened);
    const fresh = await until(host, (state) => state.started === null);
    expect(fresh).toMatchObject({ room: null, generationFailure: null, progress: null });
    host.close();
  });

  it('sends the Archipelago version only when the app gives one', async () => {
    const plain = await joined();
    expect(plain.race.sockets.sent('hello')[0]).not.toHaveProperty('archipelago');
    plain.host.close();
    const seated = await joined({ archipelago: { version: '0.6.8' } });
    expect(seated.race.sockets.sent('hello')[0]).toHaveProperty('archipelago', { version: '0.6.8' });
    seated.host.close();
  });
});
