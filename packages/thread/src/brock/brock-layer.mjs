/* @layer tooling-scripts @kind constants */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { BROCK_COMMANDS } from './brock-commands.mjs';
import { BROCK_VERBS } from './brock-verbs.mjs';
import { electronTarget } from './electron-target.mjs';
import { prewarmStep } from './prewarm-step.mjs';
import { userDataStep } from './user-data.mjs';

const APP_MARKER = 'brock.config.ts';

/** @type {import('../workspace/workspace.type.mjs').ThreadLayer} */
const BROCK_LAYER = Object.freeze({
  verbs: BROCK_VERBS,
  commands: BROCK_COMMANDS,
  provision: [userDataStep()],
  afterCreate: [prewarmStep()],
  defaultTarget: (rootDir) => (existsSync(join(rootDir, APP_MARKER)) ? electronTarget({ app: '.' }) : null),
});

export { BROCK_LAYER };
