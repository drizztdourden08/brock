/* @layer renderer-shell @kind logic */
import { base64 } from './base64';
import { FILE_CHUNK_BYTES } from './capacitor.constants';
import type { FilesystemPlugin, FsChunkCallback } from './capacitor-plugins.type';
import { dataTarget } from './data-target';

const readInChunks = (files: FilesystemPlugin, path: string, size: number): Promise<Uint8Array> => new Promise((resolve, reject) => {
  const out = new Uint8Array(size);
  let filled = 0;
  const fail = (): void => { reject(new Error(`Could not read ${path} in chunks`)); };
  const take: FsChunkCallback = (chunk, error) => {
    if (error || typeof chunk?.data !== 'string') { fail(); return; }
    if (chunk.data === '') { resolve(out.subarray(0, filled)); return; }
    const part = base64.decode(chunk.data);
    if (filled + part.length > size) { fail(); return; }
    out.set(part, filled);
    filled += part.length;
  };
  Promise.resolve(files.readFileInChunks?.({ ...dataTarget(path), chunkSize: FILE_CHUNK_BYTES }, take)).catch(fail);
});

export { readInChunks };
