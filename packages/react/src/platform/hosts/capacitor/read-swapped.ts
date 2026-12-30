/* @layer renderer-shell @kind logic */
import type { FilesystemPlugin } from './capacitor-plugins.type';
import { finishSwap } from './finish-swap';
import { orNull } from './or-null';

const readSwapped = async <T>(files: FilesystemPlugin, path: string, read: () => Promise<T | null>): Promise<T | null> =>
  (await read()) ?? ((await orNull(finishSwap(files, path))) ? read() : null);

export { readSwapped };
