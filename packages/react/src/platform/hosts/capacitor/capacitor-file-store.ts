/* @layer renderer-shell @kind logic */
import type { FileStat, FileStore } from '@drizztdourden08/brock-core';
import { base64 } from './base64';
import { fileUrl } from './file-url';
import { readByUrl } from './read-by-url';
import { readInChunks } from './read-in-chunks';
import { writeInChunks } from './write-in-chunks';
import { capacitorPlugins } from './capacitor-plugins';
import { FILE_CHUNK_BYTES, UTF8 } from './capacitor.constants';
import type { FilesystemPlugin } from './capacitor-plugins.type';
import { dataTarget as at } from './data-target';

const orNull = async <T>(work: Promise<T>): Promise<T | null> => {
  try {
    return await work;
  } catch {
    return null;
  }
};

const required = (): FilesystemPlugin => {
  const files = capacitorPlugins.files();
  if (!files) throw new Error('The Filesystem plugin is not installed: add @capacitor/filesystem to the app');
  return files;
};

const textOf = (data: string | Blob): Promise<string> => (typeof data === 'string' ? Promise.resolve(data) : data.text());

const readWhole = async (files: FilesystemPlugin, path: string): Promise<Uint8Array | null> => {
  const read = await orNull(files.readFile(at(path)));
  return read ? base64.decode(await textOf(read.data)) : null;
};

const readLarge = async (files: FilesystemPlugin, path: string): Promise<Uint8Array | null> => {
  const size = (await orNull(files.stat(at(path))))?.size ?? 0;
  if (size <= FILE_CHUNK_BYTES) return null;
  const bytes = await readByUrl(files, path, size);
  return bytes ?? (files.readFileInChunks ? orNull(readInChunks(files, path, size)) : null);
};

const createCapacitorFileStore = (): FileStore => ({
  readBytes: async (path) => {
    const files = required();
    return (await readLarge(files, path)) ?? readWhole(files, path);
  },
  readText: async (path) => {
    const read = await orNull(required().readFile({ ...at(path), encoding: UTF8 }));
    return read ? textOf(read.data) : null;
  },
  urlOf: (path) => fileUrl(required(), path),
  writeBytes: async (path, data) => { await writeInChunks(required(), path, data); },
  writeText: async (path, data) => { await required().writeFile({ ...at(path), data, encoding: UTF8, recursive: true }); },
  list: async (dir) => ((await orNull(required().readdir(at(dir))))?.files ?? []).map((entry) => entry.name),
  remove: async (path) => {
    const files = required();
    const entry = await orNull(files.stat(at(path)));
    if (entry?.type === 'directory') await files.rmdir({ ...at(path), recursive: true });
    else if (entry) await files.deleteFile(at(path));
  },
  exists: async (path) => (await orNull(required().stat(at(path)))) !== null,
  mkdir: async (dir) => { await orNull(required().mkdir({ ...at(dir), recursive: true })); },
  stat: async (path): Promise<FileStat | null> => {
    const entry = await orNull(required().stat(at(path)));
    return entry ? { bytes: entry.size ?? 0, isDirectory: entry.type === 'directory', mtimeMs: entry.mtime ?? 0 } : null;
  },
});

export { createCapacitorFileStore };
