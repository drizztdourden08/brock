/* @layer tooling-scripts @kind constants */
const LOADABLE = ['electron', 'electron/common', 'electron/renderer', 'events', 'timers', 'url'];
const SANDBOX_MODULES = new Set(LOADABLE.flatMap((name) => [name, `node:${name}`]));
const SANDBOXED_OUTPUT = { entryFileNames: '[name].cjs', chunkFileNames: '[name]-[hash].cjs' };

export { SANDBOX_MODULES, SANDBOXED_OUTPUT };
