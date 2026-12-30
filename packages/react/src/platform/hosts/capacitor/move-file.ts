/* @layer renderer-shell @kind logic */
import { DATA_DIRECTORY } from './capacitor.constants';
import type { FilesystemPlugin } from './capacitor-plugins.type';

const moveFile = (files: FilesystemPlugin, from: string, to: string): Promise<unknown> =>
  files.rename({ from, to, directory: DATA_DIRECTORY, toDirectory: DATA_DIRECTORY });

export { moveFile };
