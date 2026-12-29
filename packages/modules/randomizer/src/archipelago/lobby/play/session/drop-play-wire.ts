/* @layer core @kind logic */
import { rejectDownloads } from '../../files/reject-downloads';
import { stopPings } from '../clock/stop-pings';
import { isDurable } from '../outbox/is-durable';
import { clearProgressGate } from '../reports/clear-progress-gate';
import { freshPlayWire } from './fresh-play-wire';
import type { PlayCtx } from './play-context.type';

const dropPlayWire = (ctx: PlayCtx, reason: string): void => {
  stopPings(ctx);
  clearProgressGate(ctx.progress);
  ctx.outbox = ctx.outbox.filter(isDurable);
  ctx.uploader?.cancel();
  ctx.uploader = null;
  rejectDownloads(ctx.downloads, reason);
  ctx.wire = freshPlayWire();
};

export { dropPlayWire };
