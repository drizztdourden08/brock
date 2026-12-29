/* @layer core @kind logic */
import type { PlayCtx } from '../session/play-context.type';
import { RESULT_STATES } from './requeue-result.constants';

const isCounted = ({ state }: PlayCtx): boolean =>
  state.results !== null || state.standings.some((row) => row.member === state.memberId && RESULT_STATES.includes(row.state));

const requeueResult = (ctx: PlayCtx): void => {
  const report = ctx.resultReport;
  if (report === null || ctx.outbox.includes(report) || isCounted(ctx)) return;
  ctx.outbox.push(report);
};

export { requeueResult };
