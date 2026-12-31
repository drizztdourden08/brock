/* @layer tooling-scripts @kind logic */
import { sandboxedPreloadGuard } from './sandboxed-preload-guard.mjs';
import { SANDBOXED_OUTPUT } from './sandboxed-preload.constants.mjs';

/**
 * @param {{ sandboxed: boolean, entry: Record<string, string>, externalizeDeps: object, rollupOptions: object }} input the entries and the options of a preload with Node
 * @returns {object} the build options of the preloads
 */
const preloadBuild = ({ sandboxed, entry, externalizeDeps, rollupOptions }) => {
  if (!sandboxed) return { externalizeDeps, rollupOptions, lib: { entry } };
  return { externalizeDeps: false, rollupOptions: { plugins: [sandboxedPreloadGuard()], output: SANDBOXED_OUTPUT }, lib: { entry, formats: ['cjs'] } };
};

export { preloadBuild };
