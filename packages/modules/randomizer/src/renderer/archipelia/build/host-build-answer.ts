/* @layer renderer-shell @kind logic */
import type { PlayJoinDeps } from '../../../archipelago/lobby/play';
import { randomizerApi } from '../socket/randomizer-api';

const hostBuildAnswer = (): PlayJoinDeps['answerBuild'] => {
  const host = randomizerApi();
  if (host === null) return undefined;
  return async (challenge) => {
    if (challenge.method !== 'ranges') throw new Error('this app answers only a ranges challenge');
    const { id, nonce, ranges } = challenge;
    const result = await host.answerBuildProof({ id, nonce, ranges });
    if (!result.ok) throw new Error(result.reason);
    return { hash: result.hash };
  };
};

export { hostBuildAnswer };
