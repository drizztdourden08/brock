/* @layer core @kind logic */
import { PICTURE_MAX_BYTES, PICTURE_MIN_INTERVAL_MS } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PictureSend } from '@drizztdourden08/archipelia-lobby-protocol';
import { bytesToBase64 } from '../../crypto/bytes-to-base64';
import { canQueue } from '../reports/can-queue';
import { queueMessage } from '../reports/queue-message';
import type { PlayCtx } from '../session/play-context.type';
import type { PlayPicture } from './play-picture-tools.type';

const sendPicture = (ctx: PlayCtx, { mime, data, width, height }: PlayPicture): boolean => {
  const now = ctx.now();
  if (data.length > PICTURE_MAX_BYTES || now - ctx.wire.pictureAt < PICTURE_MIN_INTERVAL_MS) return false;
  const message: PictureSend = {
    type: 'picture.send',
    mime,
    data: bytesToBase64(data),
    ...(width === undefined ? {} : { width }),
    ...(height === undefined ? {} : { height }),
  };
  if (!canQueue(ctx, message)) return false;
  ctx.wire.pictureAt = now;
  queueMessage(ctx, message);
  return true;
};

export { sendPicture };
