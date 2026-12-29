/* @layer core @kind logic */
import type { LiveFrame } from '@drizztdourden08/archipelia-lobby-protocol';
import { decodeBase64 } from '../../crypto/decode-base64';
import { emitPlayEvent } from '../session/emit-play-event';
import type { PlayCtx } from '../session/play-context.type';

const onLiveFrame = (ctx: PlayCtx, { from, place, data }: LiveFrame): void => {
  const bytes = decodeBase64(data);
  if (bytes !== null) emitPlayEvent(ctx, { type: 'live', from, place: place ?? null, data: bytes });
};

export { onLiveFrame };
