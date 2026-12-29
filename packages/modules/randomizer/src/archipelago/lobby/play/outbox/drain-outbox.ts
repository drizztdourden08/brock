/* @layer core @kind logic */
import type { PlayCtx } from '../session/play-context.type';
import { proveIdentity } from './prove-identity';
import { sendNext } from './send-next';

const canSend = (ctx: PlayCtx): boolean => ctx.wire.welcomed && !ctx.wire.proofDue;

const drainOutbox = async (ctx: PlayCtx): Promise<void> => {
  if (ctx.wire.welcomed && ctx.wire.proofDue) await proveIdentity(ctx);
  let more = true;
  while (more) more = canSend(ctx) && await sendNext(ctx);
};

export { drainOutbox };
