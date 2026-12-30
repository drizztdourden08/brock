/* @layer renderer-shell @kind logic */
import type { Profile } from '@drizztdourden08/brock-core';
import type { RandomizerProfileConfig } from '../../augment';
import { isJoinedRoll } from '../../contract/is-joined-roll';
import { writePlacement } from '../../session/placement/write-placement';
import type { RegisteredGame } from '../game-registry/randomizer-game-state.type';
import { pendingPlacements } from './pending-placements';
import { takeLobbyChanges } from './take-lobby-changes';

const settlePendingRoll = async (game: RegisteredGame, profile: Profile, config: RandomizerProfileConfig): Promise<void> => {
  if (!pendingPlacements.has(config)) return;
  const outcome = pendingPlacements.get(config);
  pendingPlacements.delete(config);
  if (!isJoinedRoll(outcome)) {
    await writePlacement(game, profile.id, outcome);
    return;
  }
  await game.onJoined?.(outcome.result, { profileId: profile.id, config });
  await takeLobbyChanges(profile);
};

export { settlePendingRoll };
