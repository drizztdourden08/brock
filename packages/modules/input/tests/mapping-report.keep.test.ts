/* @layer electron-main @kind test */
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { MainContext } from '@drizztdourden08/brock-electron/main';
import { createMappingDb } from '../src/main/mapping-db';
import type { Sdl3Input } from '../src/main/sdl3.type';
import { UNAVAILABLE_ADDON } from '../src/main/sdl3.constants';
import { PLATFORM_NAMES } from '../src/mapping/mapping-db.constants';

const PLATFORM = `platform:${PLATFORM_NAMES[process.platform]},`;
const GAMECUBE = `03000000790000004618000000000000,GameCube Adapter,a:b1,b:b0,x:b2,${PLATFORM}`;
const GAMECUBE_IN_SDL = `03000000790000004618000000000000,GameCube Adapter,a:b1,x:b0,b:b2,${PLATFORM}`;
const CHECKSUM = `03000095090000010000000000000000,Elecom,a:b0,${PLATFORM}`;
const CHECKSUM_IN_SDL = `03000000090000010000000000000000,Elecom,crc:9500,a:b0,${PLATFORM}`;
const NO_PLATFORM = '030000005e040000140b000001050000,My pad,a:b0,b:b1,';
const UNKNOWN = `030000007e0500000920000000006800,Never read,a:b0,${PLATFORM}`;

let dir = '';
let log = vi.fn();

const dbWith = (bundledPath: string, userText: string | null, addon: Partial<Sdl3Input>) => createMappingDb({
  addon: { ...UNAVAILABLE_ADDON, ...addon },
  files: { exists: () => Promise.resolve(true), readText: () => Promise.resolve(userText) } as Partial<MainContext['files']> as MainContext['files'],
  paths: { data: () => 'user.txt' } as Partial<MainContext['paths']> as MainContext['paths'],
  log,
  bundledPath,
});

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'brock-mapping-report-'));
  log = vi.fn();
});

afterEach(() => rmSync(dir, { recursive: true, force: true }));

describe('the log of the mapping files', { tags: ['critical'] }, () => {
  it('says a file is queued, and gives the number once SDL runs', async () => {
    const bundled = join(dir, 'gamecontrollerdb.txt');
    writeFileSync(bundled, `# header\n${GAMECUBE}\n${CHECKSUM}\n${UNKNOWN}\n`);
    let table: string[] = [];
    const db = dbWith(bundled, NO_PLATFORM, { mappingList: () => table });
    await db.load();
    db.report();
    expect(log.mock.calls).toEqual([
      [`input: queued ${bundled}, SDL reads it when it starts`], ['input: queued user.txt, SDL reads it when it starts'],
    ]);
    table = [GAMECUBE_IN_SDL, CHECKSUM_IN_SDL, `${NO_PLATFORM}${PLATFORM}`];
    db.report();
    expect(log).toHaveBeenCalledWith(`input: SDL uses 2 of 3 mappings from ${bundled}`);
    expect(log).toHaveBeenCalledWith('input: SDL uses 1 of 1 mappings from user.txt');
  });

  it('warns about a file it cannot read and does not queue it', async () => {
    const unreadable = join(dir, 'gamecontrollerdb.txt');
    mkdirSync(unreadable);
    const addMappingsFromFile = vi.fn(() => 0);
    await dbWith(unreadable, null, { addMappingsFromFile }).load();
    expect(log.mock.calls).toEqual([
      [`input: could not read the mapping file ${unreadable}`, 'warn'], ['input: could not read the mapping file user.txt', 'warn'],
    ]);
    expect(addMappingsFromFile).not.toHaveBeenCalled();
  });

  it('adds a user line without a platform itself, because SDL skips it in a file', async () => {
    const bundled = join(dir, 'gamecontrollerdb.txt');
    writeFileSync(bundled, GAMECUBE);
    const addMapping = vi.fn(() => true);
    await dbWith(bundled, `${NO_PLATFORM}\n${CHECKSUM}\n`, { addMapping }).load();
    expect(addMapping.mock.calls).toEqual([[NO_PLATFORM]]);
  });
});
