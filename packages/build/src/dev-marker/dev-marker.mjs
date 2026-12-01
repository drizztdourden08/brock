/* @layer tooling-scripts @kind logic */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MARKER_NAME = '.brock-dev.json';

const markerPath = (rootDir) => join(rootDir, 'dist', MARKER_NAME);

const isAlive = (pid) => {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return error?.code === 'EPERM';
  }
};

const readMarker = (rootDir) => {
  try {
    const marker = JSON.parse(readFileSync(markerPath(rootDir), 'utf8'));
    return Number.isInteger(marker?.pid) ? marker : null;
  } catch {
    return null;
  }
};

/**
 * Records that a dev run owns this app's dist folder, and clears the record when the run ends.
 * @param {string} rootDir the app root
 * @returns {() => void} removes the marker now (also runs on exit and on signals)
 */
const writeDevMarker = (rootDir) => {
  const file = markerPath(rootDir);
  mkdirSync(join(rootDir, 'dist'), { recursive: true });
  writeFileSync(file, JSON.stringify({ pid: process.pid, startedAt: new Date().toISOString() }));
  const remove = () => rmSync(file, { force: true });
  const onSignal = () => {
    remove();
    process.exit(130);
  };
  process.once('exit', remove);
  process.once('SIGINT', onSignal);
  process.once('SIGTERM', onSignal);
  return remove;
};

/**
 * Looks for a live dev run in this app. A stale marker (dead pid) is removed.
 * @param {string} rootDir the app root
 * @returns {number | null} the pid of the live dev run, or null when none
 */
const liveDevPid = (rootDir) => {
  if (!existsSync(markerPath(rootDir))) return null;
  const marker = readMarker(rootDir);
  if (marker && marker.pid !== process.pid && isAlive(marker.pid)) return marker.pid;
  rmSync(markerPath(rootDir), { force: true });
  return null;
};

/**
 * Refuses a build while a dev run owns dist, unless forced.
 * @param {string} rootDir the app root
 * @param {boolean} [force] skip the check
 * @returns {boolean} true when the build must not go on (the message is already printed)
 */
const refuseBuildDuringDev = (rootDir, force = false) => {
  if (force) return false;
  const pid = liveDevPid(rootDir);
  if (pid === null) return false;
  console.error(`brock build: brock dev is running here (pid ${pid}); stop it first, or pass --force.`);
  return true;
};

export { liveDevPid, refuseBuildDuringDev, writeDevMarker };
