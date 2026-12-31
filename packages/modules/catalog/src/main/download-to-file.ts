/* @layer electron-main @kind logic */
import { createHash } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';
import type { Downloaded, DownloadOptions } from './download-to-file.type';
import { DOWNLOAD_TOO_LARGE } from './verify-grant.constants';

const writeChunk = async (out: ReturnType<typeof createWriteStream>, chunk: Uint8Array): Promise<void> => {
  if (!out.write(chunk)) await once(out, 'drain');
};

const pump = async (body: ReadableStream<Uint8Array>, out: ReturnType<typeof createWriteStream>, onChunk: (chunk: Uint8Array) => void): Promise<void> => {
  const reader = body.getReader();
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      onChunk(value);
      await writeChunk(out, value);
    }
  } catch (error) {
    await reader.cancel().catch(() => undefined);
    throw error;
  }
};

const save = async (body: ReadableStream<Uint8Array>, file: string, onChunk: (chunk: Uint8Array) => void): Promise<void> => {
  const out = createWriteStream(file);
  try {
    await pump(body, out, onChunk);
    out.end();
  } catch (error) {
    out.destroy();
    throw error;
  } finally {
    if (!out.closed) await once(out, 'close');
  }
};

const downloadToFile = async (url: string, options: DownloadOptions): Promise<Downloaded> => {
  const dir = await mkdtemp(join(tmpdir(), 'brock-catalog-'));
  const dispose = () => rm(dir, { recursive: true, force: true });
  const file = join(dir, 'download');
  const hash = createHash('sha256');
  let bytes = 0;
  try {
    const response = await (options.fetch ?? fetch)(url, { signal: options.signal });
    if (!response.ok || !response.body) throw new Error(`The download answered ${response.status}.`);
    await save(response.body, file, (chunk) => {
      bytes += chunk.byteLength;
      if (options.bytes !== undefined && bytes > options.bytes) throw new Error(DOWNLOAD_TOO_LARGE);
      hash.update(chunk);
      options.onProgress(bytes);
    });
    return { file, bytes, sha256: hash.digest('hex'), dispose };
  } catch (error) {
    await dispose();
    throw error;
  }
};

export { downloadToFile };
