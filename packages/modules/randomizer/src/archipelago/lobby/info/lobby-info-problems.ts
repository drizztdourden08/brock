/* @layer core @kind logic */
import { checkClientVersion, checkWorldVersion } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyProblem } from '../failure';
import type { LobbyInfo } from './lobby-info.type';
import type { InfoCheckInput } from './lobby-info-problems.type';
import { gameProblem } from './game-problem';
import { sizeProblems } from './size-problems';

const lobbyInfoProblems = (info: LobbyInfo, input: InfoCheckInput): LobbyProblem[] => {
  const { game } = input;
  const found: LobbyProblem[] = [];
  const version = checkClientVersion(info.lobby.engine.ap, {
    client: input.client,
    archipelago: { version: input.archipelagoVersion },
  });
  if (version !== null) found.push(version);
  const allowed = gameProblem(info.lobby.allowedGames, game);
  if (allowed !== null) found.push(allowed);
  const fixed = info.lobby.worlds.find((world) => world.game === game)?.worldVersion;
  const world = checkWorldVersion(fixed, game, input.worldVersion);
  if (world !== null) found.push(world);
  found.push(...sizeProblems(info.limits, input));
  return found;
};

export { lobbyInfoProblems };
