/* @layer core @kind logic */
import type { PlayCtx } from '../session/play-context.type';
import type { PlayHostTools } from '../session/play-session.type';
import { sendHostTool } from './send-host-tool';

const createHostTools = (ctx: PlayCtx): PlayHostTools => ({
  begin: ({ countdownMs, visibility }) => sendHostTool(ctx, { type: 'race.begin', countdownMs, visibility }),
  cancel: () => sendHostTool(ctx, { type: 'race.cancel' }),
  end: () => sendHostTool(ctx, { type: 'race.end' }),
  allowLate: (allow) => sendHostTool(ctx, { type: 'race.late', allow }),
  removeMember: (member, reason) =>
    sendHostTool(ctx, { type: 'member.remove', member, ...(reason === undefined ? {} : { reason }) }),
});

export { createHostTools };
