/* @layer core @kind test */
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { PlayState } from '../src/archipelago/lobby';
import { RUN_HASH, createRace, readyToStart, until } from './play-race.fixture';
import type { Hooks, Json } from './play-socket.fixture';

const startedRace = async (hooks: Hooks = {}) => {
  const race = createRace(hooks);
  const lobby = await race.open();
  const host = race.join(lobby, 'Host', { hostToken: lobby.hostToken });
  await until(host, readyToStart);
  host.host.begin({ countdownMs: 0, visibility: 'all' });
  await until(host, (state) => state.phase === 'running');
  return { race, host };
};

const ofKind = (sent: Json[], kind: string): Json[] => sent.filter((message) => message.kind === kind);

const progressValues = (sent: Json[]): unknown[] => ofKind(sent, 'progress').map((message) => message.progress);

const hasTime = (timeMs: number) => (state: PlayState): boolean => state.standings.some((row) => row.timeMs === timeMs);

describe('race reports', { tags: ['critical'] }, () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('sends progress at most once a second and keeps the latest', async () => {
    const { race, host } = await startedRace();
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
    vi.setSystemTime(Date.now() + 5000);
    host.report.progress({ values: [1] });
    host.report.progress({ values: [2] });
    host.report.progress({ values: [3] });
    await vi.advanceTimersByTimeAsync(0);
    expect(progressValues(race.sockets.sent('race.report'))).toEqual([{ values: [1] }]);
    await vi.advanceTimersByTimeAsync(1000);
    expect(progressValues(race.sockets.sent('race.report'))).toEqual([{ values: [1] }, { values: [3] }]);
    expect(host.report.progress({ values: Array.from({ length: 1000 }, () => 1) })).toBe(false);
    host.close();
  });

  it('keeps a finish made while disconnected and sends it after the resume', async () => {
    const { race, host } = await startedRace();
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const token = host.state.token;
    race.sockets.last().drop();
    expect(host.state.status).toBe('reconnecting');
    expect(host.report.finished({ timeMs: 500, runHash: RUN_HASH })).toBe(true);
    await vi.advanceTimersByTimeAsync(1000);
    await until(host, hasTime(500));
    expect(race.sockets.sent('hello').at(-1)?.resume).toBe(token);
    expect(host.state.result).toEqual({ kind: 'finished', timeMs: 500, runHash: RUN_HASH });
    host.close();
  });

  it('sends a finish again when the connection swallowed it', async () => {
    let swallow = true;
    const { race, host } = await startedRace({ intercept: (message) => message.kind === 'finished' && swallow });
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    host.report.finished({ timeMs: 700, runHash: RUN_HASH });
    await vi.waitFor(() => expect(ofKind(race.sockets.sent('race.report'), 'finished')).toHaveLength(1));
    swallow = false;
    race.sockets.last().drop();
    await vi.advanceTimersByTimeAsync(1000);
    await until(host, hasTime(700));
    const sent = ofKind(race.sockets.sent('race.report'), 'finished');
    expect(sent).toHaveLength(2);
    expect(sent[1]?.at).toBe(sent[0]?.at);
    host.close();
  });
});

const CHALLENGE = {
  type: 'build.challenge',
  id: 'b1',
  method: 'ranges',
  nonce: 'n'.repeat(43),
  deadlineMs: 5000,
  ranges: [{ file: 'app.asar', offset: 0, length: 16 }],
};

describe('a build challenge', { tags: ['standard'] }, () => {
  const joined = async (answerBuild?: () => Promise<{ hash: string }>) => {
    const race = createRace();
    const lobby = await race.open();
    const guest = race.join(lobby, 'Guest', {}, answerBuild === undefined ? {} : { answerBuild });
    await until(guest, readyToStart);
    return { race, guest };
  };

  it('is answered with the hash of the port', async () => {
    const { race, guest } = await joined(() => Promise.resolve({ hash: RUN_HASH }));
    expect(race.sockets.sent('hello')[0]?.capabilities).toEqual(['race.v1', 'build.v1']);
    race.sockets.last().inject(CHALLENGE);
    await vi.waitFor(() => expect(race.sockets.sent('build.answer')[0]).toMatchObject({ re: 'b1', hash: RUN_HASH }));
    guest.close();
  });

  it('is left unanswered without a port', async () => {
    const { race, guest } = await joined();
    race.sockets.last().inject(CHALLENGE);
    await until(guest, (state) => state.problem?.code === 'build-failed');
    expect(race.sockets.sent('build.answer')).toEqual([]);
    guest.close();
  });
});
