/* @layer core @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { emitPlayEvent } from '../session/emit-play-event';
import type { PlayCtx } from '../session/play-context.type';
import { drainOutbox } from './drain-outbox';

const reportSignFailure = (ctx: PlayCtx): void => {
  const problem = { code: 'auth-failed' as const, message: msg('randomizer:lobby.failure.sign-failed') };
  emitPlayEvent(ctx, { type: 'problem', problem });
};

const pumpOutbox = (ctx: PlayCtx): Promise<void> => {
  ctx.tail = ctx.tail.then(() => drainOutbox(ctx)).catch(() => reportSignFailure(ctx));
  return ctx.tail;
};

export { pumpOutbox };
