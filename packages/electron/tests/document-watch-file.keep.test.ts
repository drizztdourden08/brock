/* @layer electron-main @kind test */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { rename, rm, writeFile } from 'fs/promises';
import { join } from 'path';
import type { DocumentAccess } from '../src/main/documents/document-access.type';
import { openWatchWorld } from './watch-fixture';
import type { WatchWorld } from './watch-fixture';

const IN = join('sub', 'in.txt');

let world: WatchWorld;
let access: DocumentAccess;

const seen = (expected: unknown[]): Promise<void> => vi.waitFor(() => expect(world.events).toEqual(expected));

beforeEach(async () => {
  world = await openWatchWorld('brock-watch-file-');
  access = world.open();
});

afterEach(async () => {
  await rm(world.base, { recursive: true, force: true });
});

describe('K1 the watch of one granted file', { tags: ['critical'] }, () => {
  it('reports change when the file is rewritten in place', async () => {
    const { granted, fakes, listener } = world;
    const file = join(granted, IN);
    await access.watchFile(file, listener);
    expect(fakes[0]?.dir).toBe(join(granted, 'sub'));
    await writeFile(file, 'rewritten');
    fakes[0]?.signal('change', 'in.txt');
    await seen([{ kind: 'change', path: file }]);
  });

  it('reports change when a temp file is renamed over it, and nothing for the temp name', async () => {
    const { granted, fakes, listener } = world;
    const file = join(granted, IN);
    const staged = `${file}.tmp`;
    await access.watchFile(file, listener);
    await writeFile(staged, 'replaced');
    fakes[0]?.signal('rename', 'in.txt.tmp');
    await rename(staged, file);
    fakes[0]?.signal('rename', 'in.txt');
    await seen([{ kind: 'change', path: file }]);
  });

  it('reports remove when the file is deleted', async () => {
    const { granted, fakes, listener } = world;
    const file = join(granted, IN);
    await access.watchFile(file, listener);
    await rm(file);
    fakes[0]?.signal('rename', 'in.txt');
    await seen([{ kind: 'remove', path: file }]);
  });

  it('watches a file picked on its own, outside any granted folder', async () => {
    const { outside, fakes, listener } = world;
    const file = access.allow(join(outside, 'secret.txt'));
    await access.watchFile(file, listener);
    await writeFile(file, 'rewritten');
    fakes[0]?.signal('change', 'secret.txt');
    await seen([{ kind: 'change', path: file }]);
  });

  it('refuses a file that was not granted, without opening a watcher', async () => {
    const { outside, fakes, listener } = world;
    await expect(access.watchFile(join(outside, 'secret.txt'), listener)).rejects.toThrow(/may not use/);
    expect(fakes).toHaveLength(0);
  });
});
