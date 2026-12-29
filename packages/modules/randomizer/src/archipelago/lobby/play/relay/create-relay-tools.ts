/* @layer core @kind logic */
import type { PlayCtx } from '../session/play-context.type';
import type { PlayRelayTools } from './play-relay-tools.type';
import { sendRelay } from './send-relay';

const createRelayTools = (ctx: PlayCtx): PlayRelayTools => ({
  send: (data, to) => sendRelay(ctx, data, to),
});

export { createRelayTools };
