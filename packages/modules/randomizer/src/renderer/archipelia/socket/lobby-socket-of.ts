/* @layer renderer-shell @kind logic */
import type { CreateSocket } from '../../../archipelago';
import type { LobbyRef } from '../../../archipelago/lobby';
import { registeredArchipelia } from '../game/registered-archipelia';
import { createMainSocket } from './create-main-socket';

const lobbySocketOf = (ref: LobbyRef | null): CreateSocket =>
  registeredArchipelia()?.archipelia.lobbySocketFor?.(ref?.code ?? null) ?? createMainSocket;

export { lobbySocketOf };
