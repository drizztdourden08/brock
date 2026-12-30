/* @layer core @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { CreateSocket } from '../archipelago';
import type { LobbyClientIdentity } from '../archipelago/lobby';
import type { RandomizerProfileConfig } from '../augment';

type ArchipeliaGame = {
  module: string;
  worldVersion: string;
  client: LobbyClientIdentity;
  playerFile(config: RandomizerProfileConfig, appVersion: string): { slotName: string; yaml: string };
  assetUrl?(path: string): string;
  lobbySocketFor?(code: string | null): CreateSocket;
  unreachableText?(server: string): Text | null;
  isLobbyProfile?(config: RandomizerProfileConfig): boolean;
};

export type { ArchipeliaGame };
