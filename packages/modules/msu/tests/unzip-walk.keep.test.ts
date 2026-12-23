/* @layer core @kind test */
import { describe, expect, it } from 'vitest';
import { unzip, zipEntries } from '../src/archive';

const names = ['a.pcm', 'b.pcm', 'c.pcm'];

describe('the archive walk', { tags: ['critical'] }, () => {
  it('holds one entry at a time and hands every entry to the caller', async () => {
    const bytes = await zipEntries(names.map((name, index) => ({ name: `pack/${name}`, bytes: new Uint8Array([index]) })));
    const seen: [string, number, number, number][] = [];
    let open = 0;
    let most = 0;
    const count = await unzip(bytes, {
      onEntry: async (entry, done, total) => {
        open += 1;
        most = Math.max(most, open);
        await new Promise((resolve) => setTimeout(resolve, 5));
        seen.push([entry.name, entry.bytes[0] ?? -1, done, total]);
        open -= 1;
      },
    });
    expect(most).toBe(1);
    expect(count).toBe(3);
    expect(seen).toEqual(names.map((name, index) => [name, index, index + 1, 3]));
  });
});
