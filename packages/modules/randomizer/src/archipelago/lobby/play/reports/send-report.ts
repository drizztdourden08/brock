/* @layer core @kind logic */
import type { RaceReport } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayCtx } from '../session/play-context.type';
import { fitsProtocol } from './fits-protocol';
import { isRacing } from './is-racing';
import { queueMessage } from './queue-message';
import { raceReport } from './race-report';
import type { ReportFields } from './report-fields.type';

const sendReport = (ctx: PlayCtx, fields: ReportFields): RaceReport | null => {
  if (!isRacing(ctx)) return null;
  const report = raceReport(ctx, fields);
  if (!fitsProtocol(report)) return null;
  queueMessage(ctx, report);
  return report;
};

export { sendReport };
