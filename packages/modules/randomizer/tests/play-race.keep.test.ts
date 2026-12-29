/* @layer core @kind test */
import { describe, expect, it } from 'vitest';
import { createLobbyIdentity, openPlayLobby } from '../src/archipelago/lobby';
import type { LobbyIdentity } from '../src/archipelago/lobby';
import { RUN_HASH, createRace, openConfig, readyToStart, until } from './play-race.fixture';

const SKEW_MS = 60_000;

const newIdentity = (): Promise<LobbyIdentity> => {
  let stored: JsonWebKey | null = null;
  const write = (key: JsonWebKey): Promise<void> => {
    stored = key;
    return Promise.resolve();
  };
  return createLobbyIdentity({ read: () => Promise.resolve(stored), write });
};

describe('a host runs a race', { tags: ['critical'] }, () => {
  it('opens a lobby and runs it from ready to results', async () => {
    const race = createRace();
    const lobby = await race.open();
    const host = race.join(lobby, 'Host', { hostToken: lobby.hostToken });
    await until(host, readyToStart);
    expect(host.state.isHost).toBe(true);
    expect(host.setReady(true)).toBe(true);
    await until(host, (state) => state.members[0]?.ready === true);
    expect(host.host.begin({ countdownMs: 10, visibility: 'all' })).toBe(true);
    await until(host, (state) => state.phase === 'running');
    expect(host.report.started()).toBe(true);
    expect(host.report.finished({ timeMs: 1234, runHash: RUN_HASH })).toBe(true);
    const done = await until(host, (state) => state.results !== null);
    expect(done.results?.rows[0]).toMatchObject({ place: 1, timeMs: 1234, runHash: RUN_HASH });
    expect(host.report.progress({ values: [1] })).toBe(false);
    host.leave();
    expect((await host.ended).end).toBe('left');
  });

  it('returns the refusal of a password server and of a closed one', async () => {
    const codeOf = async (race: ReturnType<typeof createRace>, password?: string) => {
      const result = await openPlayLobby(openConfig({ password }), { createSocket: race.sockets.createSocket });
      return result.ok ? null : result.failure.code;
    };
    const locked = createRace({}, { mode: 'password', password: 'swordfish', allow: [], deny: [] });
    expect(await codeOf(locked)).toBe('password-needed');
    expect(await codeOf(locked, 'trout')).toBe('password-wrong');
    expect(await codeOf(locked, 'swordfish')).toBeNull();
    expect(await codeOf(createRace({}, { mode: 'closed', allow: [], deny: [] }))).toBe('open-refused');
  });

  it('refuses an invalid message before it is sent', async () => {
    const race = createRace();
    const invalid = await openPlayLobby(openConfig({ name: '' }), { createSocket: race.sockets.createSocket });
    expect(invalid.ok ? null : invalid.failure.code).toBe('bad-message');
    expect(race.sockets.sent('lobby.open')).toEqual([]);
  });
});

describe('a guest races with a skewed clock', { tags: ['critical'] }, () => {
  it('starts at the common moment, signs its reports and gets a place', async () => {
    const race = createRace();
    const lobby = await race.open();
    const host = race.join(lobby, 'Host', { hostToken: lobby.hostToken }, { identity: await newIdentity() });
    const guest = race.join(lobby, 'Guest', {}, { identity: await newIdentity(), now: () => Date.now() + SKEW_MS });
    await until(host, readyToStart);
    await until(guest, readyToStart);
    expect(Math.abs((guest.state.clock?.offset ?? 0) + SKEW_MS)).toBeLessThan(1000);
    expect(guest.host.begin({ countdownMs: 10, visibility: 'all' })).toBe(false);
    host.host.begin({ countdownMs: 10, visibility: 'all' });
    const started = await until(guest, (state) => state.start !== null && state.phase === 'running');
    const hostStarted = await until(host, (state) => state.start !== null && state.phase === 'running');
    expect(started.start?.at).toBe(hostStarted.start?.at);
    expect(Math.abs((started.start?.localAt ?? 0) - (started.start?.at ?? 0) - SKEW_MS)).toBeLessThan(1000);
    guest.report.finished({ timeMs: 100, runHash: RUN_HASH });
    host.report.finished({ timeMs: 200, runHash: RUN_HASH });
    const done = await until(host, (state) => state.results !== null);
    expect(done.results?.rows.map((row) => [row.displayName, row.place])).toEqual([['Guest', 1], ['Host', 2]]);
    const counters = race.sockets.sent('race.report').map((message) => message.counter);
    expect(counters.every((counter) => typeof counter === 'number')).toBe(true);
    host.close();
    guest.close();
  });

  it('is refused when the proof does not match the key', async () => {
    const race = createRace();
    const lobby = await race.open();
    const identity = await newIdentity();
    const other = await newIdentity();
    const guest = race.join(lobby, 'Guest', {}, { identity: { publicKey: other.publicKey, sign: identity.sign } });
    const state = await guest.ended;
    expect(state.failure?.code).toBe('auth-failed');
  });

  it('is refused when a report carries a wrong signature', async () => {
    const race = createRace();
    const lobby = await race.open();
    const identity = await newIdentity();
    const forged: LobbyIdentity = {
      publicKey: identity.publicKey,
      sign: (text) => identity.sign(text.includes('race.report') ? `${text}!` : text),
    };
    const guest = race.join(lobby, 'Guest', {}, { identity: forged });
    await until(guest, readyToStart);
    guest.setReady(true);
    expect((await guest.ended).failure?.code).toBe('auth-failed');
  });
});

describe('a setup the app cannot play', { tags: ['standard'] }, () => {
  it('blocks ready when the setup has facts and the app checks none', async () => {
    const race = createRace();
    const facts = [{ name: 'rom', value: 'abc' }];
    const lobby = await race.open({ setup: { ...openConfig().setup, facts } });
    const guest = race.join(lobby, 'Guest');
    await until(guest, (state) => state.setupCheck.status === 'failed');
    expect(guest.setReady(true)).toBe(false);
    guest.close();
  });

  it('blocks ready and sends nothing', async () => {
    const race = createRace();
    const lobby = await race.open();
    const checkSetup = () => Promise.resolve({ message: 'The facts differ.' });
    const guest = race.join(lobby, 'Guest', {}, { checkSetup });
    await until(guest, (state) => state.setupCheck.status === 'failed');
    expect(guest.setReady(true)).toBe(false);
    expect(race.sockets.sent('race.report')).toEqual([]);
    guest.close();
  });
});
