/* @layer renderer-shell @kind logic */
import { NEXT_SUFFIX } from './capacitor.constants';
import type { FilesystemPlugin } from './capacitor-plugins.type';
import { isThere } from './is-there';
import { moveFile } from './move-file';

const finishSwap = async (files: FilesystemPlugin, path: string): Promise<boolean> => {
  if (!(await isThere(files, `${path}${NEXT_SUFFIX}`)) || (await isThere(files, path))) return false;
  await moveFile(files, `${path}${NEXT_SUFFIX}`, path);
  return true;
};

export { finishSwap };
