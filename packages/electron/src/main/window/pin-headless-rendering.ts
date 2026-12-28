/* @layer electron-main @kind logic */
import type { AutomationFlags } from '@drizztdourden08/brock-core/automation';
import { GPU_FLAG, SOFTWARE_FLAG } from './headless-rendering.constants';
import { applySoftwareRendering } from './apply-software-rendering';
import { isCiHost } from './is-ci-host';

const pinHeadlessRendering = (flags: AutomationFlags, argv?: readonly string[], env?: NodeJS.ProcessEnv): void => {
  if (!flags.isHeadlessLaunch(argv)) return;
  const software = flags.hasFlag(SOFTWARE_FLAG, argv) || (isCiHost(env) && !flags.hasFlag(GPU_FLAG, argv));
  if (software) applySoftwareRendering();
};

export { pinHeadlessRendering };
