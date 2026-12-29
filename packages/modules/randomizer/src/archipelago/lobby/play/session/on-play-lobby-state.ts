/* @layer core @kind logic */
import type { PlayLobbyState } from '@drizztdourden08/archipelia-lobby-protocol';
import { isDurable } from '../outbox/is-durable';
import { pumpOutbox } from '../outbox/pump-outbox';
import { clearProgressGate } from '../reports/clear-progress-gate';
import { emitPlayEvent } from './emit-play-event';
import type { PlayCtx } from './play-context.type';

const onPlayLobbyState = (ctx: PlayCtx, lobbyState: PlayLobbyState): void => {
  if (lobbyState.phase === 'open') {
    clearProgressGate(ctx.progress);
    ctx.resultReport = null;
    ctx.outbox = ctx.outbox.filter((message) => !isDurable(message));
  }
  emitPlayEvent(ctx, { type: 'lobby-state', lobbyState });
  void pumpOutbox(ctx);
};

export { onPlayLobbyState };
