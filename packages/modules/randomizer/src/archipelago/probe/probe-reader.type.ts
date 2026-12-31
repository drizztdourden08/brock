/* @layer core @kind types */
import type { ApServerPacket } from '../protocol/server-packets.type';
import type { ProbeResult } from './probe.type';

interface ProbeReader {
  readonly askedSlot: boolean;
  read(packet: ApServerPacket): ProbeResult | null;
}

export type { ProbeReader };
