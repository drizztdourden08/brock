/* @layer core @kind logic */
import type { PlayCtx } from '../session/play-context.type';
import { fitsProtocol } from './fits-protocol';
import { isRacing } from './is-racing';
import { queueMessage } from './queue-message';
import { raceReport } from './race-report';
import type { ReportFields } from './report-fields.type';

const sendReport = (ctx: PlayCtx, fields: ReportFields): boolean => {
  if (!isRacing(ctx)) return false;
  const report = raceReport(ctx, fields);
  if (!fitsProtocol(report)) return false;
  queueMessage(ctx, report);
  return true;
};

export { sendReport };
