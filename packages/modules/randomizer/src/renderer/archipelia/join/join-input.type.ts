/* @layer renderer-shell @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { LobbyClientInfo, LobbyRef, LobbySession } from '../../../archipelago/lobby';
import type { RandomizerProfileConfig } from '../../../augment';
import type { ArchipeliaMembership } from '../membership/membership.type';
import type { WorldPackageBuild } from '../world-package/world-package.type';

type JoinInput = {
  server: string;
  lobby: LobbyRef;
  ap: string;
  slotName: string;
  yaml: string;
  build: WorldPackageBuild;
  bytes: Uint8Array;
  bundle?: Record<string, unknown> | null;
  client: LobbyClientInfo;
  seat?: string;
  token?: string;
};

type StartJoinInput = {
  server: string;
  lobby: LobbyRef;
  ap: string;
  config: RandomizerProfileConfig;
  seat?: string;
  token?: string;
};

type JoinFormOptions = {
  wanted: string | null;
  onProgress: (fraction: number) => void;
  signal?: AbortSignal;
};

type JoinOutcome =
  | { ok: true; session: LobbySession; membership: ArchipeliaMembership }
  | { ok: false; error: Text; code?: string };

type StartJoinResult = { session: LobbySession } | { error: Text };

export type { JoinFormOptions, JoinInput, JoinOutcome, StartJoinInput, StartJoinResult };
