/* @layer tooling-scripts @kind logic */
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { isNewer } from './newer-version.mjs';
import { THREAD_VERBS } from './thread-verbs.constants.mjs';

const knowsUpgrade = (bin) => existsSync(join(dirname(dirname(bin)), 'src', 'upgrade'));
const upgradeRunner = (project, globalBin, globalVersion) => {
  if (!knowsUpgrade(project.bin)) return globalBin;
  return globalVersion && isNewer(globalVersion, project.version) ? globalBin : project.bin;
};

/**
 * @param {string | undefined} command the first word after brock
 * @param {import('./find-project-build.mjs').ProjectBuild | null} project
 * @param {string} globalBin the brock-build bin this package carries
 * @param {import('./find-installed.mjs').InstalledPackage | null} [thread] the project's brock-thread
 * @param {string | null} [globalVersion] the version of the global brock-build; a newer one runs upgrade
 * @returns {string} the bin that runs the command
 */
const runnerFor = (command, project, globalBin, thread = null, globalVersion = null) => {
  if (project) return command === 'upgrade' ? upgradeRunner(project, globalBin, globalVersion) : project.bin;
  return thread && THREAD_VERBS.has(command) ? thread.bin : globalBin;
};

export { runnerFor };
