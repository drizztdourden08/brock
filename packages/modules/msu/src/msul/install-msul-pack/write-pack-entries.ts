/* @layer core @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { MsuGameConfig } from '../../config';
import { writeTrackFile } from '../../edit';
import type { PackEntries } from './install-msul-pack.type';

const writePackEntries = async (
  config: MsuGameConfig, store: FileStore, pack: string, source: PackEntries,
): Promise<Set<string>> => {
  const written = new Set<string>();
  await source.walkFiles(async (entry, done, total) => {
    if (entry.name && !written.has(entry.name)) {
      await writeTrackFile(config, store, pack, entry);
      written.add(entry.name);
    }
    source.onProgress?.(done, total);
  });
  return written;
};

export { writePackEntries };
