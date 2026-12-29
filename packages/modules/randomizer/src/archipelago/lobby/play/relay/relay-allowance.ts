/* @layer core @kind logic */
import { RELAY_BURST_BYTES, RELAY_BYTES_PER_SECOND } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayWire } from '../session/play-context.type';

const relayAllowance = ({ relayBytes, relayAt }: PlayWire, now: number): number =>
  Math.min(RELAY_BURST_BYTES, relayBytes + ((now - relayAt) * RELAY_BYTES_PER_SECOND) / 1000);

export { relayAllowance };
