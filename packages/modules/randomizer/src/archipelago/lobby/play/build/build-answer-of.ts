/* @layer core @kind logic */
import { PLAY_PROTOCOL_VERSION, validateMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import type { BuildAnswer, BuildChallenge } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayBuildAnswer } from '../join/play-config.type';

const shapeOf = (challenge: BuildChallenge, answer: PlayBuildAnswer, seq: number): BuildAnswer | null => {
  const base = { type: 'build.answer' as const, seq, re: challenge.id };
  if (challenge.method === 'ranges') return 'hash' in answer ? { ...base, method: 'ranges', hash: answer.hash } : null;
  return 'chain' in answer ? { ...base, method: 'android-key', chain: answer.chain } : null;
};

const buildAnswerOf = (challenge: BuildChallenge, answer: PlayBuildAnswer, seq: number): BuildAnswer | null => {
  const message = shapeOf(challenge, answer, seq);
  if (message === null) return null;
  return validateMessage('c2s', message, PLAY_PROTOCOL_VERSION).length === 0 ? message : null;
};

export { buildAnswerOf };
