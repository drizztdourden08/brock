/* @layer core @kind logic */
import { rejectDownloads } from '../files/reject-downloads';
import type { SessionCtx } from './session-context.type';

const endSession = (ctx: SessionCtx): void => {
  if (ctx.finished) return;
  ctx.finished = true;
  ctx.uploader?.cancel();
  ctx.uploader = null;
  ctx.reconnector.cancel();
  rejectDownloads(ctx.downloads, 'The lobby session ended.');
  const { link } = ctx;
  ctx.link = null;
  link?.close();
  ctx.settle(ctx.state);
};

export { endSession };
