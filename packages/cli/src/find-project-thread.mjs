/* @layer tooling-scripts @kind logic */
import { findInstalled } from './find-installed.mjs';

/**
 * @param {string} cwd
 * @returns {import('./find-installed.mjs').InstalledPackage | null} the nearest thread bin a project installed: brock-thread, else standards
 */
const findProjectThread = (cwd) => findInstalled(cwd, '@drizztdourden08/brock-thread', 'brock-thread.mjs') ?? findInstalled(cwd, '@drizztdourden08/standards', 'thread.mjs');

export { findProjectThread };
