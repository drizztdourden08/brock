/* @layer core @kind logic */
import type { OutboxMessage } from '../outbox/outbox.type';
import { sendTool } from '../reports/send-tool';
import type { PlayCtx } from '../session/play-context.type';

const sendInRound = (ctx: PlayCtx, build: (round: number) => OutboxMessage): boolean => {
  const { round } = ctx.state;
  return round !== null && sendTool(ctx, build(round.round));
};

export { sendInRound };
