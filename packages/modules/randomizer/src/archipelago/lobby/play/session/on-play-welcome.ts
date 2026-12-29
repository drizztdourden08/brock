/* @layer core @kind logic */
import type { PlayWelcome } from '@drizztdourden08/archipelia-lobby-protocol';
import { startPings } from '../clock/start-pings';
import { pumpOutbox } from '../outbox/pump-outbox';
import { requeueResult } from '../reports/requeue-result';
import { startSetupUpload } from '../setup/start-setup-upload';
import { emitPlayEvent } from './emit-play-event';
import type { PlayCtx } from './play-context.type';

const onPlayWelcome = (ctx: PlayCtx, message: PlayWelcome): void => {
  const { wire } = ctx;
  ctx.link?.setMaxBytes(message.limits.maxMessageBytes);
  wire.chunkBytes = message.limits.chunkBytes;
  wire.welcomed = true;
  wire.nonce = ctx.deps.identity === undefined ? null : (message.identity?.nonce ?? null);
  wire.proofDue = wire.nonce !== null;
  ctx.attempts = 0;
  ctx.reconnector.reset();
  emitPlayEvent(ctx, { type: 'welcome', welcome: message });
  requeueResult(ctx);
  void pumpOutbox(ctx);
  startPings(ctx);
  startSetupUpload(ctx, message.need);
};

export { onPlayWelcome };
