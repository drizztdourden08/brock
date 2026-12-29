/* @layer core @kind types */
import type { LobbyOpen, LobbySetup } from '@drizztdourden08/archipelia-lobby-protocol';
import type { CreateSocket } from '../../../socket/socket-link.type';
import type { LobbyFailure } from '../../failure';

type PlayOpenConfig = LobbyOpen['lobby'] & {
  server: string;
  setup: LobbySetup;
  password?: string;
};

type PlayOpenDeps = { createSocket?: CreateSocket; timeoutMs?: number };

type PlayLobbyRef = { code: string; joinToken: string; hostToken: string };

type PlayOpenResult = { ok: true; lobby: PlayLobbyRef } | { ok: false; failure: LobbyFailure };

export type { PlayLobbyRef, PlayOpenConfig, PlayOpenDeps, PlayOpenResult };
