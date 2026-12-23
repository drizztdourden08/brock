/* @layer core @kind test */
import { describe, expect, it, vi } from 'vitest';
import { createByteCache } from '../src/player/byte-cache';

describe('the byte budget cache', { tags: ['critical'] }, () => {
  it('evicts the least recently used entry first', () => {
    const onEvict = vi.fn();
    const cache = createByteCache<number, string>({ budgetBytes: 100, onEvict });
    cache.set(1, 'one', 40);
    cache.set(2, 'two', 40);
    cache.get(1);
    cache.set(3, 'three', 40);
    expect(onEvict.mock.calls).toEqual([['two']]);
    expect(cache.get(2)).toBeUndefined();
    expect(cache.totalBytes()).toBe(80);
  });

  it('never evicts the track playing now', () => {
    const onEvict = vi.fn();
    const cache = createByteCache<number, string>({ budgetBytes: 100, isPinned: (key) => key === 1, onEvict });
    cache.set(1, 'playing', 60);
    cache.set(2, 'two', 30);
    cache.set(3, 'three', 90);
    expect(onEvict.mock.calls).toEqual([['two']]);
    expect(cache.get(1)).toBe('playing');
    expect(cache.get(3)).toBe('three');
  });
});
