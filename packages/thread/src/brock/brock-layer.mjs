/* @layer tooling-scripts @kind constants */
import { linuxVerb } from '../linux/linux-verb.mjs';
import { mobileVerb } from '../mobile/mobile-verb.mjs';
import { upgradeVerb } from '../upgrade/upgrade-verb.mjs';
import { BROCK_COMMANDS } from './brock-commands.mjs';
import { defaultTarget } from './default-target.mjs';
import { prewarmStep } from './prewarm-step.mjs';
import { userDataStep } from './user-data.mjs';

/** @type {import('@drizztdourden08/standards/thread/types').ThreadLayer} */
const BROCK_LAYER = Object.freeze({
  verbs: Object.freeze({ mobile: mobileVerb, linux: linuxVerb, upgrade: upgradeVerb }),
  commands: BROCK_COMMANDS,
  provision: Object.freeze([userDataStep()]),
  afterCreate: Object.freeze([prewarmStep()]),
  defaultTarget,
  globalPackage: '@drizztdourden08/brock',
});

export { BROCK_LAYER };
