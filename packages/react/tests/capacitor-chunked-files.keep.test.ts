/* @layer renderer-shell @kind test */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createCapacitorFileStore } from '../src/platform/hosts/capacitor/capacitor-file-store';
import { FILE_CHUNK_BYTES } from '../src/platform/hosts/capacitor/capacitor.constants';

const onDisk = () => {
  const parts: Buffer[] = [];
  const size = () => parts.reduce((sum, part) => sum + part.length, 0);
  const plugin = {
    writeFile: vi.fn((options: { data: string }) => { parts.splice(0, parts.length, Buffer.from(options.data, 'base64')); return Promise.resolve({}); }),
    appendFile: vi.fn((options: { data: string }) => { parts.push(Buffer.from(options.data, 'base64')); return Promise.resolve({}); }),
    stat: () => Promise.resolve({ name: 'big.pcm', type: 'file', size: size() }),
    readFileInChunks: vi.fn((_options: unknown, callback: (chunk: { data: string }) => void) => {
      parts.forEach((part) => { callback({ data: part.toString('base64') }); });
      callback({ data: '' });
      return 'callback-1';
    }),
  };
  vi.stubGlobal('window', { Capacitor: { isNativePlatform: () => true, Plugins: { Filesystem: plugin } } });
  return { plugin, parts };
};

afterEach(() => { vi.unstubAllGlobals(); });

describe('the Capacitor file store with a large file', { tags: ['critical'] }, () => {
  it('writes it in parts and reads it back in parts', async () => {
    const { plugin, parts } = onDisk();
    const store = createCapacitorFileStore();
    const data = new Uint8Array(FILE_CHUNK_BYTES * 2 + 5).map((_, index) => index % 251);
    await store.writeBytes('packs/big.pcm', data);
    expect(plugin.writeFile).toHaveBeenCalledOnce();
    expect(plugin.appendFile).toHaveBeenCalledTimes(2);
    expect(parts.map((part) => part.length)).toEqual([FILE_CHUNK_BYTES, FILE_CHUNK_BYTES, 5]);
    const read = await store.readBytes('packs/big.pcm');
    expect(plugin.readFileInChunks).toHaveBeenCalledOnce();
    expect(Buffer.from(read ?? []).equals(Buffer.from(data))).toBe(true);
  });
});
