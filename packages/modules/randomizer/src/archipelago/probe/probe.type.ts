/* @layer core @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { ArchipelagoSocket } from '../protocol/socket.type';

type ProbeResult = { ok: true; url?: string; version?: string } | { ok: false; reason: Text };

interface ProbeConfig {
  url: string;
  game?: string;
  createSocket?(url: string): ArchipelagoSocket;
}

export type { ProbeConfig, ProbeResult };
