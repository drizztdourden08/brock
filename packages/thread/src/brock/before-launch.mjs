/* @layer tooling-scripts @kind logic */
import { markDevRun } from './dev-run-marker.mjs';
import { launchSynced } from './ensure-app-synced.mjs';
import { afterPrewarm } from './prewarm.mjs';
import { sharedBuildRestorer } from './shared-build-restorer.mjs';

/**
 * @param {{ appDir: string, worktree: import('@drizztdourden08/standards/thread/types').WorktreeContext, prod: boolean }} request
 * @returns {Promise<(start: () => import('node:child_process').ChildProcess) => Promise<import('node:child_process').ChildProcess>>} waits for the prewarm, syncs, restores the shared build
 */
const brockBeforeLaunch = async ({ appDir, worktree, prod }) => {
  await afterPrewarm(appDir, worktree.log);
  const restore = prod ? null : await sharedBuildRestorer(appDir);
  return (start) => launchSynced(appDir, worktree.log, () => {
    restore?.(appDir, { log: (line) => worktree.log(`Main and preload: ${line}`) });
    return prod ? start() : markDevRun(appDir, start());
  });
};

export { brockBeforeLaunch };
