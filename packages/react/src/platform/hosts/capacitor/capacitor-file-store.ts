/* @layer renderer-shell @kind logic */
import type { FileStat, FileStore } from '@drizztdourden08/brock-core';
import { base64 } from './base64';
import { fileUrl } from './file-url';
import { readByUrl } from './read-by-url';
import { readInChunks } from './read-in-chunks';
import { writeInChunks } from './write-in-chunks';
import { capacitorPlugins } from './capacitor-plugins';
import { FILE_CHUNK_BYTES, UTF8 } from './capacitor.constants';
import type { FilesystemPlugin, FsEntry } from './capacitor-plugins.type';
import { dataTarget as at } from './data-target';
import { dropNext } from './drop-next';
import { createFileTurns } from './file-turns';
import { orNull } from './or-null';
import { shownNames } from './shown-names';
import { readSwapped } from './read-swapped';
import { writeSwapped } from './write-swapped';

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

const textAt = async (files: FilesystemPlugin, path: string): Promise<string | null> => {
  const read = await orNull(files.readFile({ ...at(path), encoding: UTF8 }));
  return read ? textOf(read.data) : null;
};

const bytesAt = async (files: FilesystemPlugin, path: string): Promise<Uint8Array | null> =>
  (await readLarge(files, path)) ?? readWhole(files, path);

const removeAt = async (files: FilesystemPlugin, path: string): Promise<void> => {
  await dropNext(files, path);
  const entry = await orNull(files.stat(at(path)));
  if (entry?.type === 'directory') await files.rmdir({ ...at(path), recursive: true });
  else if (entry) await files.deleteFile(at(path));
};

const createSwappedFiles = () => {
  const inTurn = createFileTurns();
  const reading = <T>(path: string, read: (files: FilesystemPlugin, path: string) => Promise<T | null>): Promise<T | null> =>
    inTurn(path, () => {
      const files = required();
      return readSwapped(files, path, () => read(files, path));
    });
  return {
    reading,
    writing: async (path: string, write: (files: FilesystemPlugin, part: string) => Promise<unknown>): Promise<void> => {
      const files = required();
      await inTurn(path, () => writeSwapped(files, path, (part) => write(files, part)));
    },
    removing: async (path: string): Promise<void> => {
      const files = required();
      await inTurn(path, () => removeAt(files, path));
    },
    entryAt: (path: string): Promise<FsEntry | null> => reading(path, (files) => orNull(files.stat(at(path)))),
  };
};

const createCapacitorFileStore = (): FileStore => {
  const { reading, writing, removing, entryAt } = createSwappedFiles();
  return {
    readBytes: (path) => reading(path, bytesAt),
    readText: (path) => reading(path, textAt),
    urlOf: async (path) => {
      await entryAt(path);
      return fileUrl(required(), path);
    },
    writeBytes: (path, data) => writing(path, (files, part) => writeInChunks(files, part, data)),
    writeText: (path, data) => writing(path, (files, part) => files.writeFile({ ...at(part), data, encoding: UTF8, recursive: true })),
    list: async (dir) => shownNames((await orNull(required().readdir(at(dir))))?.files ?? []),
    remove: removing,
    exists: async (path) => (await entryAt(path)) !== null,
    mkdir: async (dir) => { await orNull(required().mkdir({ ...at(dir), recursive: true })); },
    stat: async (path): Promise<FileStat | null> => {
      const entry = await entryAt(path);
      return entry ? { bytes: entry.size ?? 0, isDirectory: entry.type === 'directory', mtimeMs: entry.mtime ?? 0 } : null;
    },
  };
};

export { createCapacitorFileStore };
