/* @layer core @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { LobbyProblem } from '../failure';

const gameProblem = (allowedGames: readonly string[] | undefined, game: string): LobbyProblem | null => {
  if (allowedGames === undefined || allowedGames.length === 0) return null;
  const wanted = game.toLowerCase();
  if (allowedGames.some((allowed) => allowed.toLowerCase() === wanted)) return null;
  return { code: 'game-not-allowed', message: msg('randomizer:lobby.failure.game-not-allowed', { game }), field: 'slots[0].game' };
};

export { gameProblem };
