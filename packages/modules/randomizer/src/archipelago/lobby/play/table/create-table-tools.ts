/* @layer core @kind logic */
import { sendHostTool } from '../reports/send-host-tool';
import type { PlayCtx } from '../session/play-context.type';
import { appendEvent } from './append-event';
import type { PlayTableTools } from './play-table-tools.type';

const createTableTools = (ctx: PlayCtx): PlayTableTools => ({
  append: (kind, body) => appendEvent(ctx, kind, body),
  setKeeper: ({ keeper, kinds }) =>
    sendHostTool(ctx, { type: 'table.keeper', kinds, ...(keeper === undefined ? {} : { keeper }) }),
});

export { createTableTools };
