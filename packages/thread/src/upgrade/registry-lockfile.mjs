/* @layer tooling-scripts @kind logic */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runIn } from './run-in.mjs';

const LOCALPKG_HOOK = '.pnpmfile.cjs';
const LOCALPKG_MARKER = 'localpkg: generated';
const LOCKFILE_ARGS = ['install', '--lockfile-only', '--ignore-pnpmfile', '--no-frozen-lockfile'];

const hasLocalpkgHook = (dir) => {
  const file = join(dir, LOCALPKG_HOOK);
  return existsSync(file) && readFileSync(file, 'utf8').includes(LOCALPKG_MARKER);
};

/**
 * @param {string} path the upgrade worktree
 * @param {{ mode: string }} plan
 * @returns {boolean} true when the install used the localpkg hook
 */
const needsRegistryLockfile = (path, plan) => plan.mode === 'registry' && hasLocalpkgHook(path);

/**
 * @param {{ path: string, plan: { mode: string } }} worktree
 * @returns {{ name: string, skipped: string, run: () => number | null }}
 */
const registryLockfileStep = ({ path, plan }) => ({
  name: 'pnpm lockfile from the registry',
  skipped: 'no localpkg hook in the worktree',
  run: () => (needsRegistryLockfile(path, plan) ? runIn.pnpm(path, LOCKFILE_ARGS) : null),
});

export { LOCKFILE_ARGS, needsRegistryLockfile, registryLockfileStep };
