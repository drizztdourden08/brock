/* @layer core @kind test */
import { describe, expect, it, vi } from 'vitest';
import { createLobbyIdentity } from '../src/archipelago/lobby';

const memoryStore = (initial: JsonWebKey | null = null) => {
  let stored = initial;
  const write = vi.fn((key: JsonWebKey) => {
    stored = key;
    return Promise.resolve();
  });
  return { read: () => Promise.resolve(stored), write };
};

describe('the lobby identity', { tags: ['critical'] }, () => {
  it('keeps one key and signs with it', async () => {
    const store = memoryStore();
    const first = await createLobbyIdentity(store);
    const second = await createLobbyIdentity(store);
    expect(first.publicKey).toHaveLength(43);
    expect(second.publicKey).toBe(first.publicKey);
    expect(await second.sign('text')).toBe(await first.sign('text'));
    expect(await first.sign('text')).toMatch(/^[A-Za-z0-9_-]{86}$/);
    expect(store.write).toHaveBeenCalledTimes(1);
  });

  it('raises on a stored key it cannot read and leaves it there', async () => {
    const store = memoryStore({ kty: 'OKP', crv: 'Ed25519', x: 'broken', d: 'broken' });
    await expect(createLobbyIdentity(store)).rejects.toThrow('cannot be read');
    expect(store.write).not.toHaveBeenCalled();
  });
});
