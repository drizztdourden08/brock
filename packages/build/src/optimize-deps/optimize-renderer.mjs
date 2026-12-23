/* @layer tooling-scripts @kind logic */
import { DEV_MODE } from '../build-reuse/build-reuse.constants.mjs';
import { depsReady } from '../shared-deps-cache/shared-deps-cache-plugin.mjs';
import { MANUAL_OPTIMIZE_WARNING } from './optimize-deps.constants.mjs';

/**
 * @param {any} config the resolved renderer config
 * @param {() => Promise<any>} run the call that would print Vite's manual-call deprecation line
 * @returns {Promise<any>} what run returned
 */
const withoutManualWarning = async (config, run) => {
  const { logger } = config;
  const warn = logger.warn;
  logger.warn = (message, options) => {
    if (!String(message).includes(MANUAL_OPTIMIZE_WARNING)) warn.call(logger, message, options);
  };
  try {
    return await run();
  } finally {
    logger.warn = warn;
  }
};

/**
 * @param {any} vite the app's vite
 * @param {Record<string, any>} renderer the renderer config of electron-vite dev
 * @param {() => void} [onBundling] called when the pre-bundle starts
 * @returns {Promise<number | null>} bundled count; null when deps were in place
 */
const optimizeRenderer = async (vite, renderer, onBundling) => {
  const config = await vite.resolveConfig(renderer, 'serve', DEV_MODE);
  if (depsReady(config)) return null;
  onBundling?.();
  const metadata = await withoutManualWarning(config, () => vite.optimizeDeps(config));
  await vite.resolveConfig(renderer, 'serve', DEV_MODE);
  return Object.keys(metadata?.optimized ?? {}).length;
};

export { optimizeRenderer };
