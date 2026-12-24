/* @layer core @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
const MIB = 1048576;

const TOO_LARGE_KEYS = {
  world: 'randomizer:lobby.failure.world-too-large',
  yaml: 'randomizer:lobby.failure.yaml-too-large',
  upload: 'randomizer:lobby.failure.upload-too-large',
} as const satisfies Readonly<Record<string, MessageKey>>;

export { MIB, TOO_LARGE_KEYS };
