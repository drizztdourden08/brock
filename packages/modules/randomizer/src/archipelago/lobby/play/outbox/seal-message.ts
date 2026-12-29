/* @layer core @kind logic */
import { signedTextOf } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayCtx } from '../session/play-context.type';
import { isSigned } from './is-signed';
import type { OutboxMessage } from './outbox.type';

const sealMessage = async (ctx: PlayCtx, message: OutboxMessage): Promise<OutboxMessage> => {
  const { identity } = ctx.deps;
  const { nonce } = ctx.wire;
  if (identity === undefined || nonce === null || !isSigned(message)) return message;
  ctx.counter += 1;
  const counted = { ...message, counter: ctx.counter };
  return { ...counted, sig: await identity.sign(signedTextOf(counted, nonce)) };
};

export { sealMessage };
