/* @layer core @kind test */
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { describe, expect, it, vi } from 'vitest';
import { downloadToFile } from '../src/main/download-to-file';

const CHUNK = new Uint8Array(4).fill(7);
const URL_OF_ITEM = 'https://cdn.example.com/abc.zip';

const endlessBody = () => {
  const cancel = vi.fn();
  const body = new ReadableStream<Uint8Array>({ pull: (controller) => controller.enqueue(CHUNK), cancel });
  return { cancel, fetch: () => Promise.resolve(new Response(body)) };
};

describe('K4 a download stops at the announced size', { tags: ['critical'] }, () => {
  it('closes the connection at the first chunk that goes over', async () => {
    const { cancel, fetch } = endlessBody();
    const onProgress = vi.fn();
    await expect(downloadToFile(URL_OF_ITEM, { signal: new AbortController().signal, bytes: 10, onProgress, fetch })).rejects.toThrow(/larger than the published item/);
    expect(cancel).toHaveBeenCalledOnce();
    expect(onProgress.mock.calls).toEqual([[4], [8]]);
  });

  it('keeps a file of exactly the announced size, and removes it on dispose', async () => {
    const fetch = () => Promise.resolve(new Response(CHUNK));
    const downloaded = await downloadToFile(URL_OF_ITEM, { signal: new AbortController().signal, bytes: 4, onProgress: () => undefined, fetch });
    expect(new Uint8Array(await readFile(downloaded.file))).toEqual(CHUNK);
    await downloaded.dispose();
    expect(existsSync(downloaded.file)).toBe(false);
  });
});
