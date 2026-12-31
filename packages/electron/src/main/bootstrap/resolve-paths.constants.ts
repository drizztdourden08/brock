/* @layer electron-main @kind constants */
import type { BootstrapPaths } from '../types/main-context.type';

const DEFAULT_PATHS: Required<BootstrapPaths> = {
  preload: '../preload/preload.mjs',
  renderer: '../renderer/index.html',
  splash: '../renderer/splash.html',
  splashPreload: '../preload/splash-preload.mjs',
};

const SANDBOXED_PRELOADS = { preload: '../preload/preload.cjs', splashPreload: '../preload/splash-preload.cjs' };

const PRELOAD_FALLBACK = '../preload/preload.js';
const SPLASH_PRELOAD_FALLBACK = '../preload/splash-preload.js';

export { DEFAULT_PATHS, PRELOAD_FALLBACK, SANDBOXED_PRELOADS, SPLASH_PRELOAD_FALLBACK };
