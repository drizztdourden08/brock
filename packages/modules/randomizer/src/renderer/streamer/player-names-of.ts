/* @layer renderer-shell @kind logic */
import type { NetworkPlayer } from '../../archipelago';

const playerNamesOf = (players: readonly Pick<NetworkPlayer, 'name' | 'alias'>[]): string[] =>
  players.flatMap(({ name, alias }) => [name, alias]);

export { playerNamesOf };
