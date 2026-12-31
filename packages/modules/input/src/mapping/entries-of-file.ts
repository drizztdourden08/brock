/* @layer core @kind logic */
import { PLATFORM_NAMES } from './mapping-db.constants';
import type { MappingEntry } from './mapping-entry.type';
import { parseMapping } from './parse-mapping';

const entriesOfFile = (text: string | null | undefined, nodePlatform: string): MappingEntry[] => {
  const platform = PLATFORM_NAMES[nodePlatform];
  return (text ?? '').split(/\r?\n/).flatMap((line) => {
    const entry = line.trimStart().startsWith('#') ? null : parseMapping(line);
    return entry && (!entry.platform || entry.platform === platform) ? [entry] : [];
  });
};

export { entriesOfFile };
