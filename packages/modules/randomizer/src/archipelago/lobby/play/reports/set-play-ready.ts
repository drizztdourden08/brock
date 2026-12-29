/* @layer core @kind logic */
import type { PlayCtx } from '../session/play-context.type';
import { fitsProtocol } from './fits-protocol';
import { queueMessage } from './queue-message';
import { raceReport } from './race-report';

const setPlayReady = (ctx: PlayCtx, ready: boolean): boolean => {
  const { phase, setupCheck } = ctx.state;
  if (ctx.finished || ctx.leaving || !ctx.wire.welcomed || phase !== 'open') return false;
  if (ready && setupCheck.status !== 'ok') return false;
  const report = raceReport(ctx, { kind: 'ready', ready });
  if (!fitsProtocol(report)) return false;
  queueMessage(ctx, report);
  return true;
};

export { setPlayReady };
