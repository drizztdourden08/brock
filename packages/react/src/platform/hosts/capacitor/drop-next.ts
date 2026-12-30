/* @layer renderer-shell @kind logic */
import { NEXT_SUFFIX } from './capacitor.constants';
import type { FilesystemPlugin } from './capacitor-plugins.type';
import { dataTarget } from './data-target';
import { isThere } from './is-there';

const dropNext = async (files: FilesystemPlugin, path: string): Promise<void> => {
  const next = `${path}${NEXT_SUFFIX}`;
  if (await isThere(files, next)) await files.deleteFile(dataTarget(next));
};

export { dropNext };
