/* @layer tooling-scripts @kind logic */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { electronTarget } from './electron-target.mjs';

const APP_MARKER = 'brock.config.ts';

/**
 * @param {string} rootDir
 * @returns {import('@drizztdourden08/standards/thread/types').LaunchTarget | null} the app target of a repo with no workspace file
 */
const defaultTarget = (rootDir) => (existsSync(join(rootDir, APP_MARKER)) ? electronTarget({ app: '.' }) : null);

export { defaultTarget };
