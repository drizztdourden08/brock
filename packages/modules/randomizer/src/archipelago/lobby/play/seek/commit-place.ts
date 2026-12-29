/* @layer core @kind logic */
import { placeCommitmentOf } from '@drizztdourden08/archipelia-lobby-protocol';
import { fitsProtocol } from '../reports/fits-protocol';
import { sendTool } from '../reports/send-tool';
import type { PlayCtx } from '../session/play-context.type';
import type { PlayPlaceSecret } from './play-seek-tools.type';

const commitPlace = async (ctx: PlayCtx, { place, salt }: PlayPlaceSecret): Promise<boolean> => {
  const round = ctx.state.round?.round;
  const member = ctx.state.memberId;
  if (round === undefined || member === null) return false;
  if (!fitsProtocol({ type: 'place.reveal', round, place, salt })) return false;
  const commitment = await placeCommitmentOf({ round, member, place, salt });
  return ctx.state.round?.round === round && sendTool(ctx, { type: 'place.commit', round, commitment });
};

export { commitPlace };
