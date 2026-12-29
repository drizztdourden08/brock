/* @layer core @kind logic */
import type { Progress } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayCtx } from '../session/play-context.type';
import { fitsProtocol } from './fits-protocol';
import { isRacing } from './is-racing';
import { offerProgress } from './offer-progress';
import { raceReport } from './race-report';

const sendProgress = (ctx: PlayCtx, progress: Progress): boolean => {
  if (!isRacing(ctx) || ctx.state.phase !== 'running' || !ctx.wire.welcomed) return false;
  const report = raceReport(ctx, { kind: 'progress', progress });
  if (!fitsProtocol(report)) return false;
  offerProgress(ctx, report);
  return true;
};

export { sendProgress };
