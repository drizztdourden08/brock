/* @layer renderer-shell @kind logic */
import { DATA_DIRECTORY } from './capacitor.constants';
import type { FsTarget } from './capacitor-plugins.type';

const dataTarget = (path: string): FsTarget => ({ path, directory: DATA_DIRECTORY });

export { dataTarget };
