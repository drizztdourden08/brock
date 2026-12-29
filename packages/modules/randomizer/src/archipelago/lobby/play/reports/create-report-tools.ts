/* @layer core @kind logic */
import type { PlayCtx } from '../session/play-context.type';
import type { PlayReports } from '../session/play-session.type';
import { sendProgress } from './send-progress';
import { sendReport } from './send-report';
import { sendResult } from './send-result';

const createReportTools = (ctx: PlayCtx): PlayReports => ({
  started: () => sendReport(ctx, { kind: 'started' }),
  progress: (progress) => sendProgress(ctx, progress),
  paused: (paused) => sendReport(ctx, { kind: 'paused', paused }),
  finished: ({ timeMs, runHash }) => sendResult(ctx, { kind: 'finished', timeMs, runHash }),
  forfeit: () => sendResult(ctx, { kind: 'forfeit' }),
});

export { createReportTools };
