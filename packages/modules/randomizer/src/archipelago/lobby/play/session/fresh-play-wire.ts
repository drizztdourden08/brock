/* @layer core @kind logic */
import { DEFAULT_LIMITS } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayWire } from './play-context.type';

const freshPlayWire = (): PlayWire => ({
  welcomed: false,
  nonce: null,
  proofDue: false,
  chunkBytes: DEFAULT_LIMITS.chunkBytes,
  pingTimers: [],
});

export { freshPlayWire };
