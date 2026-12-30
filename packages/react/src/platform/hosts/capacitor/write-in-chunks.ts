/* @layer renderer-shell @kind logic */
import { base64 } from './base64';
import { FILE_CHUNK_BYTES } from './capacitor.constants';
import type { FilesystemPlugin } from './capacitor-plugins.type';
import { dataTarget } from './data-target';

const partAt = (data: Uint8Array, start: number): string => base64.encode(data.subarray(start, start + FILE_CHUNK_BYTES));

const writeInChunks = async (files: FilesystemPlugin, path: string, data: Uint8Array): Promise<void> => {
  await files.writeFile({ ...dataTarget(path), data: partAt(data, 0), recursive: true });
  for (let start = FILE_CHUNK_BYTES; start < data.length; start += FILE_CHUNK_BYTES) {
    await files.appendFile({ ...dataTarget(path), data: partAt(data, start) });
  }
};

export { writeInChunks };
