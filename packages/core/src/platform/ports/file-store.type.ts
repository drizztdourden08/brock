/* @layer core @kind types */
import type { FileStat } from './storage.type';

interface FileStore {
  readBytes: (path: string) => Promise<Uint8Array | null>;
  readText: (path: string) => Promise<string | null>;
  writeBytes: (path: string, data: Uint8Array) => Promise<void>;
  writeText: (path: string, data: string) => Promise<void>;
  list: (dir: string) => Promise<string[]>;
  remove: (path: string) => Promise<void>;
  exists: (path: string) => Promise<boolean>;
  mkdir: (dir: string) => Promise<void>;
  stat: (path: string) => Promise<FileStat | null>;
  urlOf?: (path: string) => Promise<string | null>;
  trash?: (path: string) => Promise<void>;
}

export type { FileStore };
