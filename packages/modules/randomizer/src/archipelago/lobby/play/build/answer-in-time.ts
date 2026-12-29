/* @layer core @kind logic */
import type { BuildChallenge } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayBuildAnswer, PlayJoinDeps } from '../join/play-config.type';

const answerInTime = async (
  answerBuild: PlayJoinDeps['answerBuild'],
  challenge: BuildChallenge,
): Promise<PlayBuildAnswer | null> => {
  if (answerBuild === undefined) return null;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<null>((resolve) => { timer = setTimeout(() => resolve(null), challenge.deadlineMs); });
  try {
    return await Promise.race([answerBuild(challenge), late]);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
};

export { answerInTime };
