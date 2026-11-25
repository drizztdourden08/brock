/* @layer tooling-scripts @kind logic */
import { launchSynced } from './ensure-app-synced.mjs';
import { afterPrewarm } from './prewarm.mjs';
import { sharedBuildRestorer } from './shared-build-restorer.mjs';

/**
 * @type {import('../launch/electron-target.mjs').BeforeLaunch}
 */
const brockBeforeLaunch = async ({ appDir, worktree, prod }) => {
  await afterPrewarm(appDir, worktree.log);
  const restore = prod ? null : await sharedBuildRestorer(appDir);
  return (start) => launchSynced(appDir, worktree.log, () => {
    restore?.(appDir, { log: (line) => worktree.log(`Main and preload: ${line}`) });
    return start();
  });
};

export { brockBeforeLaunch };
