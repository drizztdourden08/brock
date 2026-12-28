/* @layer tooling-scripts @kind logic */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const CONFIG_FILE = join('include-config-release', 'build_config', 'SDL_build_config.h');

const hasUdev = (file) => existsSync(file) && /^#define HAVE_LIBUDEV_H 1\b/m.test(readFileSync(file, 'utf8'));

/**
 * @param {string} sdlBuildDir a configured SDL build folder
 * @param {string} [platform]
 * @returns {void} throws on Linux when SDL would be built without udev
 */
const requireUdev = (sdlBuildDir, platform = process.platform) => {
  if (platform !== 'linux' || hasUdev(join(sdlBuildDir, CONFIG_FILE))) return;
  throw new Error('SDL was configured without udev (SDL_LIBUDEV is OFF), so it would take every USB controller from the system. Install libudev-dev and build again.');
};

export { requireUdev };
