/* @layer core @kind logic */
import { PLAY_PROTOCOL_VERSION } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayClientMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { closedEarly, connectionFailed, connectionLost } from '../../failure';
import { openWireLink } from '../../link/open-wire-link';
import { scheduleReconnect } from '../../session/schedule-reconnect';
import { buildPlayHello } from '../join/build-play-hello';
import { dropPlayWire } from './drop-play-wire';
import { emitPlayEvent } from './emit-play-event';
import { failPlaySession } from './fail-play-session';
import type { PlayCtx } from './play-context.type';
import { routePlayMessage } from './route-play-message';

const onClosed = (ctx: PlayCtx, opened: boolean): void => {
  ctx.link = null;
  if (ctx.finished) return;
  dropPlayWire(ctx, 'The lobby connection closed.');
  if (ctx.leaving) return;
  if (ctx.state.token === null) {
    failPlaySession(ctx, opened ? closedEarly() : connectionFailed(ctx.config.server));
    return;
  }
  scheduleReconnect(ctx, () => failPlaySession(ctx, connectionLost()));
};

const connectPlaySession = (ctx: PlayCtx): void => {
  if (ctx.finished) return;
  const link = openWireLink<PlayClientMessage>(ctx.config.server, ctx.createSocket, {
    onOpen: (url) => {
      if (ctx.link !== link) return;
      emitPlayEvent(ctx, { type: 'connected', url });
      link.send(buildPlayHello(ctx, link.nextSeq()));
    },
    onMessage: (outcome) => {
      if (ctx.link === link) routePlayMessage(ctx, outcome);
    },
    onClose: (opened) => {
      if (ctx.link === link) onClosed(ctx, opened);
    },
  }, PLAY_PROTOCOL_VERSION);
  ctx.link = link;
};

export { connectPlaySession };
