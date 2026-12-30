/* @layer renderer-shell @kind logic */
import type { FilesystemPlugin } from './capacitor-plugins.type';
import { dataTarget } from './data-target';
import { orNull } from './or-null';

const isThere = async (files: FilesystemPlugin, path: string): Promise<boolean> => (await orNull(files.stat(dataTarget(path)))) !== null;

export { isThere };
