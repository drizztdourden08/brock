/* @layer core @kind types */
import type { EntryWalk } from '../../archive';

interface InstallOptions {
  desiredName?: string;
  onProgress?: (done: number, total: number) => void;
}

interface InstallResult {
  pack: string;
  ownName: string;
  fileCount: number;
  trackCount: number;
  missingFiles: string[];
}

interface PackEntries {
  walkFiles: EntryWalk;
  onProgress?: InstallOptions['onProgress'];
}

export type { InstallOptions, InstallResult, PackEntries };
