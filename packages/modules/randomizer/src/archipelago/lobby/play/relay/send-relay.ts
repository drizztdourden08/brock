/* @layer core @kind logic */
import { RELAY_MAX_BYTES } from '@drizztdourden08/archipelia-lobby-protocol';
import type { RelaySend } from '@drizztdourden08/archipelia-lobby-protocol';
import { bytesToBase64 } from '../../crypto/bytes-to-base64';
import { canQueue } from '../reports/can-queue';
import { queueMessage } from '../reports/queue-message';
import type { PlayCtx } from '../session/play-context.type';
import { relayAllowance } from './relay-allowance';

const sendRelay = (ctx: PlayCtx, data: Uint8Array, to?: string): boolean => {
  if (data.length > RELAY_MAX_BYTES) return false;
  const message: RelaySend = { type: 'relay.send', data: bytesToBase64(data), ...(to === undefined ? {} : { to }) };
  const now = ctx.now();
  const allowance = relayAllowance(ctx.wire, now);
  if (data.length > allowance || !canQueue(ctx, message)) return false;
  ctx.wire.relayBytes = allowance - data.length;
  ctx.wire.relayAt = now;
  queueMessage(ctx, message);
  return true;
};

export { sendRelay };
