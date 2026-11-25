/* @layer tooling-scripts @kind logic */
import { electronTarget as standardsTarget } from '@drizztdourden08/standards/thread/kit';
import { brockBeforeLaunch } from './before-launch.mjs';
import { buildIfStale } from './build-if-stale.mjs';
import { ensureElectronBinary } from './electron-binary.mjs';

/**
 * @param {Parameters<typeof standardsTarget>[0]} [options]
 * @returns {import('@drizztdourden08/standards/thread/types').LaunchTarget} the standards electron target with the Brock hooks
 */
const electronTarget = (options = {}) => standardsTarget({ beforeLaunch: brockBeforeLaunch, buildIfStale, ensureBinary: ensureElectronBinary, ...options });

export { electronTarget };
