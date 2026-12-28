/* @layer renderer-shell @kind logic */
import type { RandomizerProfileConfig } from '../../augment';

const maskedConfig = (config: RandomizerProfileConfig, masked: (value: string) => string): RandomizerProfileConfig => ({
  ...config,
  seed: masked(config.seed),
  ...(config.serverUrl === undefined ? {} : { serverUrl: masked(config.serverUrl) }),
  ...(config.slotName === undefined ? {} : { slotName: masked(config.slotName) }),
});

export { maskedConfig };
