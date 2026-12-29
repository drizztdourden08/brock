/* @layer core @kind logic */
import type { PictureShow } from '@drizztdourden08/archipelia-lobby-protocol';
import { decodeBase64 } from '../../crypto/decode-base64';
import { emitPlayEvent } from '../session/emit-play-event';
import type { PlayCtx } from '../session/play-context.type';

const onPictureShow = (ctx: PlayCtx, { from, at, mime, data, width, height }: PictureShow): void => {
  const bytes = decodeBase64(data);
  if (bytes === null) return;
  emitPlayEvent(ctx, {
    type: 'picture',
    from,
    at,
    mime,
    data: bytes,
    ...(width === undefined ? {} : { width }),
    ...(height === undefined ? {} : { height }),
  });
};

export { onPictureShow };
