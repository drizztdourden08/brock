/* @layer tooling-scripts @kind constants */
import { mobileVerb } from '../mobile/mobile-verb.mjs';
import { linuxVerb } from '../linux/linux-verb.mjs';
import { upgradeVerb } from '../upgrade/upgrade-verb.mjs';

const BROCK_VERBS = Object.freeze({ mobile: mobileVerb, linux: linuxVerb, upgrade: upgradeVerb });

export { BROCK_VERBS };
