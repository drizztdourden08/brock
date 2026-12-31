/* @layer electron-main @kind types */
import type { MainContext } from '@drizztdourden08/brock-electron/main';
import type { Sdl3Input } from './sdl3.type';
import type { MappingEntry } from '../mapping/mapping-entry.type';

type MappingDbInput = Pick<MainContext, 'files' | 'paths' | 'log'> & {
  addon: Sdl3Input;
  bundledPath: string | undefined;
};

interface QueuedFile {
  path: string;
  entries: MappingEntry[];
}

interface MappingDb {
  load: () => Promise<void>;
  report: () => void;
  add: (mapping: string) => Promise<boolean>;
  list: () => MappingEntry[];
  forGuid: (guid: string) => string | null;
}

export type { MappingDbInput, MappingDb, QueuedFile };
