/* @layer tooling-scripts @kind logic */
import { electronTarget as baseElectronTarget } from '../launch/electron-target.mjs';
import { brockBeforeLaunch } from './brock-before-launch.mjs';
import { buildIfStale } from './build-if-stale.mjs';

/**
 * @param {Parameters<typeof baseElectronTarget>[0]} [options]
 * @returns {import('../workspace/workspace.type.mjs').LaunchTarget} the electron target with the Brock hooks
 */
const electronTarget = (options = {}) => baseElectronTarget({ beforeLaunch: brockBeforeLaunch, buildIfStale, ...options });

export { electronTarget };
