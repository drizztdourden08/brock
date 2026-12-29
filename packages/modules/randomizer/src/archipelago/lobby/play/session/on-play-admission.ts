/* @layer core @kind logic */
import type { AdmissionMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { emitPlayEvent } from './emit-play-event';
import { endPlaySession } from './end-play-session';
import type { PlayCtx } from './play-context.type';

const onPlayAdmission = (ctx: PlayCtx, message: AdmissionMessage): void => {
  emitPlayEvent(ctx, { type: 'admission', state: message.state, reason: message.reason ?? null });
  if (message.state === 'refused' || message.state === 'removed') endPlaySession(ctx);
};

export { onPlayAdmission };
