/* @layer tooling-scripts @kind logic */
import { findInstalled } from './find-installed.mjs';

/**
 * @param {string} cwd
 * @returns {import('./find-installed.mjs').InstalledPackage | null} brock-thread's bin, else the standards one
 */
const findProjectThread = (cwd) => findInstalled(cwd, '@drizztdourden08/brock-thread', 'brock-thread.mjs') ?? findInstalled(cwd, '@drizztdourden08/standards', 'thread.mjs');

export { findProjectThread };
