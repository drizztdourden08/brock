/* @layer core @kind logic */
import type { MappingEntry } from './mapping-entry.type';
import { parseMappings } from './parse-mappings';

const withoutChecksum = (guid: string): string => `${guid.slice(0, 4)}0000${guid.slice(8)}`;

const deviceKey = ({ guid, name }: MappingEntry): string => `${withoutChecksum(guid)},${name}`;

const countMappingsInUse = (entries: readonly MappingEntry[], sdlLines: readonly string[]): number => {
  const known = new Set(parseMappings(sdlLines).map(deviceKey));
  return entries.filter((entry) => known.has(deviceKey(entry))).length;
};

export { countMappingsInUse };
