/* @layer core @kind logic */
import type { PlayCtx } from '../session/play-context.type';
import type { PlayPictureTools } from './play-picture-tools.type';
import { sendPicture } from './send-picture';

const createPictureTools = (ctx: PlayCtx): PlayPictureTools => ({
  send: (picture) => sendPicture(ctx, picture),
});

export { createPictureTools };
