/* @layer core @kind logic */
import { createUploader } from '../../upload/create-uploader';
import { emitPlayEvent } from '../session/emit-play-event';
import type { PlayCtx } from '../session/play-context.type';

const startSetupUpload = (ctx: PlayCtx, need: string[]): void => {
  const { link, setupFile } = ctx;
  if (link === null || setupFile === null || !need.includes(setupFile.sha256)) return;
  ctx.uploader = createUploader<'setup'>({
    link,
    files: new Map([[setupFile.sha256, setupFile]]),
    chunkBytes: ctx.wire.chunkBytes,
    emit: () => undefined,
    fail: (problem) => emitPlayEvent(ctx, { type: 'problem', problem }),
    onIdle: () => undefined,
  });
  ctx.uploader.start([setupFile.sha256]);
};

export { startSetupUpload };
