/* @layer core @kind logic */
import {
  ANDROID_KEY_CAPABILITY,
  BUILD_CAPABILITY,
  IDENTITY_CAPABILITY,
  RACE_CAPABILITY,
} from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayJoinConfig, PlayJoinDeps } from './play-config.type';

const playCapabilities = (config: PlayJoinConfig, deps: PlayJoinDeps): string[] => {
  const owned: string[] = [RACE_CAPABILITY, IDENTITY_CAPABILITY, BUILD_CAPABILITY, ANDROID_KEY_CAPABILITY];
  const served: string[] = [RACE_CAPABILITY];
  if (deps.identity !== undefined) served.push(IDENTITY_CAPABILITY);
  if (deps.answerBuild !== undefined) served.push(BUILD_CAPABILITY);
  if (deps.answerBuild !== undefined && config.androidKey === true) served.push(ANDROID_KEY_CAPABILITY);
  const extra = (config.capabilities ?? []).filter((capability) => !owned.includes(capability));
  return [...new Set([...served, ...extra])];
};

export { playCapabilities };
