/* @layer core @kind logic */
import { LIVE_FRAME_MAX_BYTES, LIVE_FRAMES_PER_SECOND, LIVE_WINDOW_MS } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LiveSend } from '@drizztdourden08/archipelia-lobby-protocol';
import { bytesToBase64 } from '../../crypto/bytes-to-base64';
import { canQueue } from '../reports/can-queue';
import { queueMessage } from '../reports/queue-message';
import type { PlayCtx } from '../session/play-context.type';

const sendLive = (ctx: PlayCtx, data: Uint8Array, place?: string): boolean => {
  if (data.length > LIVE_FRAME_MAX_BYTES) return false;
  const message: LiveSend = { type: 'live.send', data: bytesToBase64(data), ...(place === undefined ? {} : { place }) };
  const now = ctx.now();
  const recent = ctx.wire.liveSentAt.filter((at) => now - at < LIVE_WINDOW_MS);
  if (recent.length >= LIVE_FRAMES_PER_SECOND || !canQueue(ctx, message)) return false;
  ctx.wire.liveSentAt = [...recent, now];
  queueMessage(ctx, message);
  return true;
};

export { sendLive };
