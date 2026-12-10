/* @layer tooling-scripts @kind logic */
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { isNewer } from './newer-version.mjs';
import { THREAD_VERBS } from './thread-verbs.constants.mjs';

const knowsUpgrade = (bin) => existsSync(join(dirname(dirname(bin)), 'src', 'upgrade'));
const upgradeRunner = (project, global) => {
  if (!knowsUpgrade(project.bin)) return global.bin;
  return global.version && isNewer(global.version, project.version) ? global.bin : project.bin;
};

/**
 * @param {string | undefined} command the first word after brock
 * @param {import('./find-project-build.mjs').ProjectBuild | null} project
 * @param {{ bin: string, version?: string }} global the global brock-build, which runs upgrade when newer
 * @param {import('./find-installed.mjs').InstalledPackage | null} [thread] the project's brock-thread
 * @returns {string} the bin that runs the command
 */
const runnerFor = (command, project, global, thread = null) => {
  if (project) return command === 'upgrade' ? upgradeRunner(project, global) : project.bin;
  return thread && THREAD_VERBS.has(command) ? thread.bin : global.bin;
};

export { runnerFor };
