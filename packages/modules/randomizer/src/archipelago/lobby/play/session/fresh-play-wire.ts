/* @layer core @kind logic */
import { DEFAULT_LIMITS, RELAY_BURST_BYTES } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayWire } from './play-context.type';

const freshPlayWire = (): PlayWire => ({
  welcomed: false,
  nonce: null,
  proofDue: false,
  chunkBytes: DEFAULT_LIMITS.chunkBytes,
  bestTrip: Number.POSITIVE_INFINITY,
  pingTimers: [],
  relayBytes: RELAY_BURST_BYTES,
  relayAt: Number.NEGATIVE_INFINITY,
  liveSentAt: [],
  pictureAt: Number.NEGATIVE_INFINITY,
});

export { freshPlayWire };
