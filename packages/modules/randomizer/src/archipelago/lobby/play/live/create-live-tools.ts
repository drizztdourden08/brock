/* @layer core @kind logic */
import type { PlayCtx } from '../session/play-context.type';
import type { PlayLiveTools } from './play-live-tools.type';
import { sendLive } from './send-live';

const createLiveTools = (ctx: PlayCtx): PlayLiveTools => ({
  send: (data, place) => sendLive(ctx, data, place),
});

export { createLiveTools };
