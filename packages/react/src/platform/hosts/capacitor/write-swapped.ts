/* @layer renderer-shell @kind logic */
import { NEXT_SUFFIX, PART_SUFFIX } from './capacitor.constants';
import type { FilesystemPlugin } from './capacitor-plugins.type';
import { dataTarget } from './data-target';
import { dropNext } from './drop-next';
import { finishSwap } from './finish-swap';
import { isThere } from './is-there';
import { moveFile } from './move-file';
import { orNull } from './or-null';

const swapIn = async (files: FilesystemPlugin, path: string): Promise<void> => {
  try {
    await moveFile(files, `${path}${NEXT_SUFFIX}`, path);
  } catch (error) {
    if (await isThere(files, path)) await orNull(dropNext(files, path));
    throw error;
  }
};

const writeSwapped = async (files: FilesystemPlugin, path: string, write: (part: string) => Promise<unknown>): Promise<void> => {
  const part = `${path}${PART_SUFFIX}`;
  await finishSwap(files, path);
  try {
    await write(part);
    await moveFile(files, part, `${path}${NEXT_SUFFIX}`);
  } catch (error) {
    await orNull(files.deleteFile(dataTarget(part)));
    throw error;
  }
  await swapIn(files, path);
};

export { writeSwapped };
