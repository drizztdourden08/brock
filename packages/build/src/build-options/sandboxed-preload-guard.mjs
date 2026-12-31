/* @layer tooling-scripts @kind logic */
import { SANDBOX_MODULES } from './sandboxed-preload.constants.mjs';

const loadsOf = (chunk) => (chunk.type === 'chunk' ? [...chunk.imports, ...chunk.dynamicImports] : [])
  .filter((name) => !SANDBOX_MODULES.has(name))
  .map((name) => `  ${chunk.fileName} loads "${name}"`);

/**
 * @returns {import('vite').Plugin} fails the build on a load the sandbox refuses
 */
const sandboxedPreloadGuard = () => ({
  name: 'brock-sandboxed-preload-guard',
  generateBundle(_options, bundle) {
    const loads = Object.values(bundle).flatMap(loadsOf);
    if (loads.length === 0) return;
    this.error(
      `brock: product.window.sandbox is on, so each preload must be one file that loads only electron, events, timers and url.\n${loads.join('\n')}\n`
      + 'Move code that needs Node to the main process behind an IPC channel, and import the rest statically.',
    );
  },
});

export { sandboxedPreloadGuard };
