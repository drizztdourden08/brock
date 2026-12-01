/* @layer tooling-scripts @kind logic */
import { writeDevMarker } from '../dev-marker/dev-marker.mjs';
import { LIVE_BROCK_ENV } from '../optimize-deps/optimize-deps.constants.mjs';
import { runElectronVite } from './electron-vite.mjs';
import { prebundleForDev } from './prebundle-for-dev.mjs';

/**
 * @param {{ rootDir: string, passthrough?: string[], liveBrock?: boolean }} ctx liveBrock keeps linked Brock as hot source
 * @returns {Promise<number>} exit code
 */
const runDev = async (ctx) => {
  if (ctx.liveBrock) process.env[LIVE_BROCK_ENV] = '1';
  const clear = writeDevMarker(ctx.rootDir);
  try {
    return await runElectronVite('dev', { ...ctx, beforeStart: () => prebundleForDev(ctx.rootDir) });
  } finally {
    clear();
  }
};

export { runDev };
