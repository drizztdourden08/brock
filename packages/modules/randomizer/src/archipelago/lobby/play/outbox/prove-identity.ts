/* @layer core @kind logic */
import { identityTextOf } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayCtx } from '../session/play-context.type';

const proveIdentity = async (ctx: PlayCtx): Promise<void> => {
  const { link, wire } = ctx;
  const { identity } = ctx.deps;
  const { memberId } = ctx.state;
  if (link === null || identity === undefined || wire.nonce === null || memberId === null) return;
  const signature = await identity.sign(identityTextOf(wire.nonce, memberId));
  if (ctx.link !== link) return;
  link.send({ type: 'identity.proof', seq: link.nextSeq(), signature });
  wire.proofDue = false;
};

export { proveIdentity };
