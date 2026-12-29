/* @layer core @kind logic */
import type { ErrorMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { failureOfError, problemOfError } from '../../failure';
import { rejectDownload } from '../../files/reject-download';
import { emitPlayEvent } from './emit-play-event';
import { failPlaySession } from './fail-play-session';
import { onPlayAdmission } from './on-play-admission';
import type { PlayCtx } from './play-context.type';

const onPlayError = (ctx: PlayCtx, message: ErrorMessage): void => {
  if (message.code === 'refused' && message.fatal) {
    onPlayAdmission(ctx, { type: 'admission', state: 'refused', reason: message.message });
    return;
  }
  if (message.fatal) {
    failPlaySession(ctx, failureOfError(message));
    return;
  }
  if (rejectDownload(ctx.downloads, message.re, message.message)) return;
  emitPlayEvent(ctx, { type: 'problem', problem: problemOfError(message) });
};

export { onPlayError };
