/* @layer electron-main @kind logic */
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import type { MappingDb, MappingDbInput, QueuedFile } from './mapping-db.type';
import { bundledDbCandidates } from './bundled-db-candidates';
import { isMappingLine } from '../mapping/is-mapping-line';
import { countMappingsInUse } from '../mapping/count-mappings-in-use';
import { entriesOfFile } from '../mapping/entries-of-file';
import { parseMapping } from '../mapping/parse-mapping';
import { parseMappings } from '../mapping/parse-mappings';
import type { MappingEntry, MappingSource } from '../mapping/mapping-entry.type';
import { USER_DB_PATH } from '../mapping/mapping-db.constants';

const createMappingDb = ({ addon, files, paths, log, bundledPath }: MappingDbInput): MappingDb => {
  let cached: MappingEntry[] | null = null;
  let bundledGuids = new Set<string>();
  let userGuids = new Set<string>();
  let queued: QueuedFile[] = [];

  const queue = (path: string, text: string | null): MappingEntry[] => {
    if (text === null) {
      log(`input: could not read the mapping file ${path}`, 'warn');
      return [];
    }
    addon.addMappingsFromFile(path);
    const entries = entriesOfFile(text, process.platform);
    queued.push({ path, entries });
    log(`input: queued ${path}, SDL reads it when it starts`);
    return entries;
  };

  const load = async (): Promise<void> => {
    queued = [];
    const bundled = bundledDbCandidates(bundledPath).find((candidate) => existsSync(candidate));
    if (bundled) {
      const entries = queue(bundled, await readFile(bundled, 'utf8').catch(() => null));
      bundledGuids = new Set(entries.map((entry) => entry.guid));
    } else log('input: no bundled mapping database found', 'warn');
    if (await files.exists(USER_DB_PATH)) {
      const entries = queue(paths.data(USER_DB_PATH), await files.readText(USER_DB_PATH));
      for (const entry of entries) if (!entry.platform) addon.addMapping(entry.mapping);
      userGuids = new Set(entries.map((entry) => entry.guid));
    }
    cached = null;
  };

  const report = (): void => {
    const sdlLines = addon.mappingList?.() ?? [];
    if (sdlLines.length === 0) return;
    for (const { path, entries } of queued) {
      log(`input: SDL uses ${countMappingsInUse(entries, sdlLines)} of ${entries.length} mappings from ${path}`);
    }
  };

  const add = async (mapping: string): Promise<boolean> => {
    const line = mapping.trim();
    if (!isMappingLine(line) || !addon.addMapping(line)) return false;
    const guid = parseMapping(line)?.guid;
    if (guid) userGuids.add(guid);
    cached = null;
    const existing = (await files.readText(USER_DB_PATH)) ?? '';
    const separator = existing.length > 0 && !existing.endsWith('\n') ? '\n' : '';
    await files.writeText(USER_DB_PATH, `${existing}${separator}${line}\n`);
    return true;
  };

  const sourceOf = (guid: string): MappingSource => {
    if (userGuids.has(guid)) return 'user';
    return bundledGuids.has(guid) ? 'bundled' : 'builtin';
  };

  const list = (): MappingEntry[] => {
    if (cached) return cached;
    const entries = parseMappings(addon.mappingList?.() ?? [], sourceOf);
    if (entries.length > 0) cached = entries;
    return entries;
  };

  return { load, report, add, list, forGuid: addon.mappingForGuid };
};

export { createMappingDb };
