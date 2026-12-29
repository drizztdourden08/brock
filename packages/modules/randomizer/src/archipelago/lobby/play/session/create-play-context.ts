/* @layer core @kind logic */
import { createListenerSet } from '../../../client/listener-set';
import { createReconnector } from '../../../reconnect/reconnector';
import { createBrowserSocket } from '../../../socket/browser-socket';
import { MAX_RECONNECTS } from '../../lobby.constants';
import type { PlayJoinConfig, PlayJoinDeps } from '../join/play-config.type';
import { freshProgressGate } from '../reports/fresh-progress-gate';
import { connectPlaySession } from './connect-play-session';
import { emitPlayEvent } from './emit-play-event';
import { freshPlayWire } from './fresh-play-wire';
import { initialPlayState } from './initial-play-state';
import type { PlayCtx } from './play-context.type';
import type { PlayState } from './play-state.type';

const createPlayContext = (config: PlayJoinConfig, deps: PlayJoinDeps, settle: (state: PlayState) => void): PlayCtx => {
  const now = deps.now ?? (() => Date.now());
  const ctx: PlayCtx = {
    config,
    deps,
    createSocket: deps.createSocket ?? createBrowserSocket,
    now,
    maxReconnects: deps.maxReconnects ?? MAX_RECONNECTS,
    setupFile: null,
    setupRun: 0,
    state: initialPlayState(config.token ?? null),
    listeners: createListenerSet(),
    link: null,
    wire: freshPlayWire(),
    outbox: [],
    resultReport: null,
    tail: Promise.resolve(),
    counter: Math.floor(now()),
    progress: freshProgressGate(),
    uploader: null,
    downloads: new Map(),
    reconnector: createReconnector(
      () => connectPlaySession(ctx),
      (delayMs, attempt) => emitPlayEvent(ctx, { type: 'reconnecting', attempt, delayMs }),
    ),
    attempts: 0,
    leaving: false,
    finished: false,
    settle,
  };
  return ctx;
};

export { createPlayContext };
