/* @layer core @kind logic */
import type { LobbySetupMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { emitPlayEvent } from '../session/emit-play-event';
import type { PlayCtx } from '../session/play-context.type';
import { checkSharedSetup } from './check-shared-setup';

const onSetup = (ctx: PlayCtx, message: LobbySetupMessage): void => {
  ctx.setupRun += 1;
  const run = ctx.setupRun;
  emitPlayEvent(ctx, { type: 'setup', setup: message.setup });
  emitPlayEvent(ctx, { type: 'setup-check', check: { status: 'checking' } });
  void checkSharedSetup(ctx, message.setup).then((check) => {
    if (run === ctx.setupRun && !ctx.finished) emitPlayEvent(ctx, { type: 'setup-check', check });
  });
};

export { onSetup };
