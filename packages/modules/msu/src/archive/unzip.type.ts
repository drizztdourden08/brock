/* @layer core @kind types */
import type { ArchiveEntry } from './archive-entry.type';

interface UnzipOptions {
  accept?: (name: string) => boolean;
  onEntry: (entry: ArchiveEntry, done: number, total: number) => void | Promise<void>;
}

type EntryWalk = (onEntry: UnzipOptions['onEntry']) => Promise<number>;

export type { EntryWalk, UnzipOptions };
