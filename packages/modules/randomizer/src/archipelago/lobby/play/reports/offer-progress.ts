/* @layer core @kind logic */
import { REPORT_MIN_INTERVAL_MS } from '@drizztdourden08/archipelia-lobby-protocol';
import type { RaceReport } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayCtx } from '../session/play-context.type';
import { queueMessage } from './queue-message';

const release = (ctx: PlayCtx): void => {
  const gate = ctx.progress;
  const report = gate.waiting;
  gate.timer = null;
  gate.waiting = null;
  if (report === null) return;
  gate.sentAt = ctx.now();
  queueMessage(ctx, report);
};

const offerProgress = (ctx: PlayCtx, report: RaceReport): void => {
  const gate = ctx.progress;
  gate.waiting = report;
  if (gate.timer !== null) return;
  const wait = gate.sentAt + REPORT_MIN_INTERVAL_MS - ctx.now();
  if (wait <= 0) release(ctx);
  else gate.timer = setTimeout(() => release(ctx), wait);
};

export { offerProgress };
