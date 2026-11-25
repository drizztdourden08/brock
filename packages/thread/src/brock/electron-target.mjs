/* @layer tooling-scripts @kind logic */
import { electronTarget as baseElectronTarget } from '../launch/electron-target.mjs';
import { brockBeforeLaunch } from './brock-before-launch.mjs';
import { buildIfStale } from './build-if-stale.mjs';

/**
 * @param {Parameters<typeof baseElectronTarget>[0]} [options]
 * @returns {import('../workspace/workspace.type.mjs').LaunchTarget} an electron target wired to the Brock build, sync and prewarm
 */
const electronTarget = (options = {}) => baseElectronTarget({ beforeLaunch: brockBeforeLaunch, buildIfStale, ...options });

export { electronTarget };
