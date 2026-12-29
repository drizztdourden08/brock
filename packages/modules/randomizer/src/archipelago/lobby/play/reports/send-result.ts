/* @layer core @kind logic */
import { emitPlayEvent } from '../session/emit-play-event';
import type { PlayCtx } from '../session/play-context.type';
import type { PlayOwnResult } from '../session/play-state.type';
import { clearProgressGate } from './clear-progress-gate';
import { sendReport } from './send-report';

const sendResult = (ctx: PlayCtx, result: PlayOwnResult): boolean => {
  const report = sendReport(ctx, result);
  if (report === null) return false;
  ctx.resultReport = report;
  clearProgressGate(ctx.progress);
  ctx.outbox = ctx.outbox.filter((message) => message.type !== 'race.report' || message.kind !== 'progress');
  emitPlayEvent(ctx, { type: 'result', result });
  return true;
};

export { sendResult };
