/* @layer renderer-shell @kind test */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createProfileStore } from '@drizztdourden08/brock-core';
import type { FileStore, Profile, ProfilePatch, ProfileStore } from '@drizztdourden08/brock-core';
import type { LobbyEvent, LobbyJoinState, LobbySession } from '../src/archipelago/lobby';
import { reduceLobby } from '../src/archipelago/lobby/session/reduce-lobby';
import type { RandomizerModeId, RandomizerProfileConfig } from '../src/augment';
import { joinedRoll } from '../src/contract/joined-roll';
import type { RandomizerGame } from '../src/contract/randomizer-game.type';
import { readMembership } from '../src/renderer/archipelia/membership/read-membership';
import { writeMembership } from '../src/renderer/archipelia/membership/write-membership';
import { lobbyWatch } from '../src/renderer/archipelia/watch/lobby-watch';
import { useRandomizerGameStore } from '../src/renderer/game-registry/behavior/useRandomizerGameStore';
import { randomizerProfileHooks } from '../src/renderer/profile-hooks/randomizer-profile-hooks';
import { JOIN_STATE, MEMBERSHIP, STARTED } from './archipelia-membership.fixture';

const disk = vi.hoisted((): { store: ProfileStore | null } => ({ store: null }));

const storeOf = (): ProfileStore => {
  if (disk.store === null) throw new Error('no store');
  return disk.store;
};

vi.mock('@drizztdourden08/brock-react', () => ({
  loadProfile: (id: string) => storeOf().load(id),
  updateProfile: (id: string, patch: ProfilePatch) => storeOf().update(id, patch),
  readConfig: (id: string) => storeOf().readConfig(id),
  writeConfig: (id: string, config: Record<string, unknown>) => storeOf().writeConfig(id, config),
  useProfilesStore: { getState: () => ({ active: null, setActive: () => undefined, refresh: () => Promise.resolve() }) },
}));

const slowFiles = (): FileStore => {
  const files = new Map<string, string>();
  const later = <T>(work: () => T): Promise<T> => new Promise((resolve) => { setTimeout(() => resolve(work()), 1); });
  return {
    readBytes: () => Promise.resolve(null),
    readText: (path) => later(() => files.get(path) ?? null),
    writeBytes: () => Promise.resolve(),
    writeText: (path, data) => later(() => { files.set(path, data); }),
    list: () => Promise.resolve([]),
    remove: () => Promise.resolve(),
    exists: (path) => Promise.resolve(files.has(path)),
    mkdir: () => Promise.resolve(),
    stat: () => Promise.resolve(null),
  };
};

const sessionOf = () => {
  let state: LobbyJoinState = JOIN_STATE;
  const listeners = new Set<(event: LobbyEvent, state: LobbyJoinState) => void>();
  const session: LobbySession = {
    get state() { return state; },
    ended: new Promise(() => undefined),
    subscribe: (listener) => {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
    setReady: () => undefined,
    setSlots: () => undefined,
    downloadFile: () => Promise.reject(new Error('no file')),
    leave: () => undefined,
    close: () => undefined,
  };
  const emit = (event: LobbyEvent): void => {
    state = reduceLobby(state, event);
    for (const listener of [...listeners]) listener(event, state);
  };
  return { session, emit };
};

const CONFIG: RandomizerProfileConfig = { mode: 'archipelia' as string as RandomizerModeId, seed: '', options: {}, slotName: 'Player' };
const START: LobbyEvent = { type: 'started', started: STARTED };

const registerGame = (session: LobbySession): void => {
  useRandomizerGameStore.getState().register({
    id: 'toy',
    roll: () => Promise.resolve(joinedRoll(session)),
    onJoined: async (_result, { profileId }) => {
      await writeMembership(profileId, MEMBERSHIP);
      lobbyWatch.adopt(profileId, session, MEMBERSHIP);
    },
  } as Partial<RandomizerGame<unknown>> as RandomizerGame<unknown>);
};

const createWhile = async (...missed: LobbyEvent[]): Promise<{ profile: Profile; emit: (event: LobbyEvent) => void }> => {
  const { session, emit } = sessionOf();
  registerGame(session);
  for (const event of missed) emit(event);
  return { profile: await storeOf().create({ name: 'Phone', randomizer: { ...CONFIG } }), emit };
};

const kindOf = async (id: string) => (await readMembership(id))?.state.kind;

describe('a lobby that moves on while the profile is made', { tags: ['critical'] }, () => {
  beforeEach(() => { disk.store = createProfileStore(slowFiles(), randomizerProfileHooks); });
  afterEach(() => useRandomizerGameStore.setState({ game: null }));

  it('gives the new profile the room that started in between', async () => {
    const { profile } = await createWhile(START);
    expect(profile.randomizer).toMatchObject({ mode: 'online', serverUrl: 'ws://room.example.org:38281' });
    expect((await storeOf().load(profile.id))?.randomizer).toEqual(profile.randomizer);
    expect(await kindOf(profile.id)).toBe('started');
  });

  it('takes the address the room moved to after it started', async () => {
    const { profile } = await createWhile(START, { type: 'room', state: 'hosting', address: 'moved.example.org:4000' });
    expect(profile.randomizer).toMatchObject({ mode: 'online', serverUrl: 'moved.example.org:4000' });
  });

  it('keeps a refusal and a failed generation that came in between', async () => {
    const refused = await createWhile(START, { type: 'admission', state: 'removed', reason: 'bye' });
    expect(await kindOf(refused.profile.id)).toBe('refused');
    expect(lobbyWatch.isWatched(refused.profile.id)).toBe(false);
    const failed = await createWhile({ type: 'generation-failed', stage: 'fill', message: 'boom' });
    expect(await kindOf(failed.profile.id)).toBe('failed');
    expect(lobbyWatch.isWatched(failed.profile.id)).toBe(true);
  });

  it('keeps the room when the profile is selected at the moment it starts', async () => {
    const { profile, emit } = await createWhile();
    const selected = storeOf().touch(profile.id);
    emit(START);
    await selected;
    await vi.waitFor(async () => expect((await storeOf().load(profile.id))?.randomizer?.mode).toBe('online'));
    await storeOf().touch(profile.id);
    expect((await storeOf().load(profile.id))?.randomizer?.mode).toBe('online');
  });
});
