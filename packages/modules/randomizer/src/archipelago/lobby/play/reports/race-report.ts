/* @layer core @kind logic */
import type { RaceReport } from '@drizztdourden08/archipelia-lobby-protocol';
import { serverNow } from '../clock/server-now';
import type { PlayCtx } from '../session/play-context.type';
import type { ReportFields } from './report-fields.type';

const raceReport = (ctx: PlayCtx, fields: ReportFields): RaceReport => ({
  type: 'race.report',
  at: serverNow(ctx),
  ...fields,
});

export { raceReport };
