/* @layer core @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { SlotReading } from '../client/online-host.type';
import type { ArchipelagoSocket } from '../protocol/socket.type';

type ProbeResult = { ok: true; url?: string; version?: string } | { ok: false; reason: Text; refused?: boolean };

interface ProbeSlot {
  slotName: string;
  password?: string;
  read(slotData: unknown): SlotReading<unknown>;
}

interface ProbeTarget {
  url: string;
  createSocket?(url: string): ArchipelagoSocket;
}

type ProbeConfig = ProbeTarget & ({ game?: string; slot?: undefined } | { game: string; slot: ProbeSlot });

export type { ProbeConfig, ProbeResult, ProbeSlot };
