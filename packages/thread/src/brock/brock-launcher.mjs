/* @layer tooling-scripts @kind logic */
import { installLauncher as installOn, launcherSource as sourceOf } from '@drizztdourden08/standards/thread';
import { BROCK_LAYER } from './brock-layer.mjs';

const OPTIONS = { globalPackage: BROCK_LAYER.globalPackage };

/**
 * @param {string} name
 * @returns {string} the launcher source that may install the global Brock
 */
const launcherSource = (name) => sourceOf(name, OPTIONS);

/**
 * @param {string} rootDir
 * @param {string} name
 * @param {boolean} force
 */
const installLauncher = (rootDir, name, force) => installOn(rootDir, name, force, OPTIONS);

export { installLauncher, launcherSource };
