/* @layer tooling-scripts @kind constants */
const BROCK_COMMANDS = Object.freeze({
  webBuild: Object.freeze(['pnpm', 'exec', 'brock', 'web', 'build']),
  packageBuild: Object.freeze(['pnpm', 'exec', 'brock', 'package']),
});

export { BROCK_COMMANDS };
