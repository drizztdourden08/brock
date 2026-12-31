/* @layer electron-main @kind logic */
import { existsSync } from 'fs';
import { isAbsolute, resolve } from 'path';
import type { BootstrapPaths } from '../types/main-context.type';
import type { ResolvedPaths } from '../window/window-setup.type';
import { DEFAULT_PATHS, PRELOAD_FALLBACK, SANDBOXED_PRELOADS, SPLASH_PRELOAD_FALLBACK } from './resolve-paths.constants';
import { mainScriptDir } from './main-script-dir';

const resolvePaths = (paths: BootstrapPaths = {}, sandbox = false): ResolvedPaths => {
  const base = mainScriptDir();
  const absolute = (path: string): string => (isAbsolute(path) ? path : resolve(base, path));
  const firstPresent = (preferred: string, fallback: string): string => (existsSync(absolute(preferred)) ? preferred : fallback);
  const preloads = sandbox ? SANDBOXED_PRELOADS : {
    preload: firstPresent(DEFAULT_PATHS.preload, PRELOAD_FALLBACK),
    splashPreload: firstPresent(DEFAULT_PATHS.splashPreload, SPLASH_PRELOAD_FALLBACK),
  };
  return {
    preload: absolute(paths.preload ?? preloads.preload),
    renderer: absolute(paths.renderer ?? DEFAULT_PATHS.renderer),
    splash: absolute(paths.splash ?? DEFAULT_PATHS.splash),
    splashPreload: absolute(paths.splashPreload ?? preloads.splashPreload),
  };
};

export { resolvePaths };
