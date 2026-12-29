/* @layer core @kind logic */
import type { BuildChallenge } from '@drizztdourden08/archipelia-lobby-protocol';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { emitPlayEvent } from '../session/emit-play-event';
import type { PlayCtx } from '../session/play-context.type';
import { answerInTime } from './answer-in-time';
import { buildAnswerOf } from './build-answer-of';

const answerChallenge = async (ctx: PlayCtx, challenge: BuildChallenge): Promise<void> => {
  const { link } = ctx;
  const answer = await answerInTime(ctx.deps.answerBuild, challenge);
  if (link === null || ctx.link !== link) return;
  const message = answer === null ? null : buildAnswerOf(challenge, answer, link.nextSeq());
  if (message !== null) {
    link.send(message);
    return;
  }
  const problem = { code: 'build-failed' as const, message: msg('randomizer:lobby.failure.build-unanswered') };
  emitPlayEvent(ctx, { type: 'problem', problem });
};

const onBuildChallenge = (ctx: PlayCtx, challenge: BuildChallenge): void => {
  void answerChallenge(ctx, challenge);
};

export { onBuildChallenge };
