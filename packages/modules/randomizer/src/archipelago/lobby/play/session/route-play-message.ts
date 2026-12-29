/* @layer core @kind logic */
import type { DecodeOutcome, PlayServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { emitPlayEvent } from './emit-play-event';
import type { PlayCtx } from './play-context.type';
import { PLAY_HANDLERS } from './play-handlers.constants';

const routePlayMessage = (ctx: PlayCtx, outcome: DecodeOutcome): void => {
  if (ctx.finished) return;
  if (!outcome.ok) {
    emitPlayEvent(ctx, { type: 'problem', problem: { code: outcome.failure.code, message: outcome.failure.message } });
    return;
  }
  if (!outcome.known) return;
  const message = outcome.message as PlayServerMessage;
  if (ctx.uploader?.handle(message) === true) return;
  const handler = PLAY_HANDLERS[message.type] as ((ctx: PlayCtx, message: PlayServerMessage) => void) | undefined;
  handler?.(ctx, message);
};

export { routePlayMessage };
