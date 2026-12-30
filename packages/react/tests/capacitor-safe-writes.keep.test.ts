/* @layer renderer-shell @kind test */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createCapacitorFileStore } from '../src/platform/hosts/capacitor/capacitor-file-store';

interface At { path: string }

const PATH = 'profiles/p1.json';
const OLD = '{"old":true}';
const NEW = '{"new":true}';

const phone = (disk: Map<string, string>, stepsToLive = Infinity) => {
  let left = stepsToLive;
  const step = async (change: () => void) => {
    await Promise.resolve();
    if (left <= 0) await new Promise(() => undefined);
    left -= 1;
    change();
  };
  const found = (asked: string) => {
    const path = asked.replace('./', '');
    return disk.has(path) ? Promise.resolve(disk.get(path) ?? '') : Promise.reject(new Error('File does not exist'));
  };
  const write = async (path: string, data: string) => {
    await step(() => { disk.set(path, ''); });
    await step(() => { disk.set(path, data.slice(0, 4)); });
    await step(() => { disk.set(path, data); });
  };
  const rename = async ({ from, to }: { from: string; to: string }) => {
    const data = await found(from);
    await step(() => { disk.delete(to); });
    await step(() => { disk.delete(from); disk.set(to, data); });
  };
  const plugin = {
    readFile: async ({ path }: At) => ({ data: await found(path) }),
    writeFile: vi.fn(({ path, data }: At & { data: string }) => write(path, data)),
    rename: vi.fn(rename),
    stat: async ({ path }: At) => ({ name: path, type: 'file', size: (await found(path)).length }),
    deleteFile: ({ path }: At) => step(() => { disk.delete(path); }),
    readdir: () => Promise.resolve({ files: [...disk.keys()].map((name) => ({ name: name.replace('profiles/', ''), type: 'file' })) }),
  };
  vi.stubGlobal('window', { Capacitor: { isNativePlatform: () => true, Plugins: { Filesystem: plugin } } });
  return plugin;
};

const settle = () => new Promise((resolve) => { setTimeout(resolve, 0); });

const killedAfter = async (steps: number, folder: string, before: string | null) => {
  const path = `${folder}/${steps}.json`;
  const disk = new Map(before === null ? [] : [[path, before]]);
  phone(disk, steps);
  void createCapacitorFileStore().writeText(path, NEW);
  await settle();
  phone(disk);
  return { disk, path };
};

afterEach(() => { vi.unstubAllGlobals(); });

describe('a phone file while it is written', { tags: ['critical'] }, () => {
  it('gives a read during a write the old or the new text', async () => {
    phone(new Map([[PATH, OLD]]));
    const store = createCapacitorFileStore();
    const before = store.readText(PATH);
    const write = store.writeText(PATH, NEW);
    const during = [store.readText(PATH), store.readText(`./${PATH}`)];
    expect(await before).toBe(OLD);
    expect(await Promise.all(during)).toEqual([NEW, NEW]);
    await write;
  });

  it('holds a whole text whichever step the app is killed at', async () => {
    const seen = new Set<string | null>();
    for (let steps = 0; steps <= 8; steps += 1) {
      const { path } = await killedAfter(steps, 'whole', OLD);
      const text = await createCapacitorFileStore().readText(path);
      expect([OLD, NEW]).toContain(text);
      seen.add(text);
    }
    expect([...seen]).toEqual([OLD, NEW]);
  });

  it('keeps the text through a second kill during the next write', async () => {
    for (let first = 0; first <= 7; first += 1) {
      for (let second = 0; second <= 9; second += 1) {
        const { disk, path } = await killedAfter(first, `twice-${second}`, OLD);
        phone(disk, second);
        void createCapacitorFileStore().writeText(path, NEW);
        await settle();
        phone(disk);
        expect([OLD, NEW]).toContain(await createCapacitorFileStore().readText(path));
      }
    }
  });

  it('keeps the old text when the write fails', async () => {
    const plugin = phone(new Map([[PATH, OLD]]));
    plugin.writeFile.mockRejectedValueOnce(new Error('no space left'));
    const store = createCapacitorFileStore();
    await expect(store.writeText(PATH, NEW)).rejects.toThrow('no space left');
    expect(await store.readText(PATH)).toBe(OLD);
  });

  it('lists only the real names, and a removed file stays removed', async () => {
    const disk = new Map([[`${PATH}.brock-next`, NEW], ['profiles/p2.json', OLD], ['profiles/p2.json.brock-part', '{"ne']]);
    phone(disk);
    const store = createCapacitorFileStore();
    expect(await store.list('profiles')).toEqual(['p1.json', 'p2.json']);
    await store.remove(PATH);
    expect(await store.exists(PATH)).toBe(false);
  });
});
