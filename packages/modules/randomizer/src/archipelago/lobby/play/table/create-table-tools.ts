/* @layer core @kind logic */
import { sendHostTool } from '../reports/send-host-tool';
import { sendTool } from '../reports/send-tool';
import type { PlayCtx } from '../session/play-context.type';
import type { PlayTableTools } from './play-table-tools.type';

const createTableTools = (ctx: PlayCtx): PlayTableTools => ({
  append: (kind, body) => sendTool(ctx, { type: 'event.append', kind, body }),
  setKeeper: ({ keeper, kinds }) =>
    sendHostTool(ctx, { type: 'table.keeper', kinds, ...(keeper === undefined ? {} : { keeper }) }),
});

export { createTableTools };
