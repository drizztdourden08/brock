/* @layer core @kind logic */
import { createHostTools } from '../reports/create-host-tools';
import { createReportTools } from '../reports/create-report-tools';
import { setPlayReady } from '../reports/set-play-ready';
import { closePlaySession } from '../session/close-play-session';
import { createPlayContext } from '../session/create-play-context';
import { leavePlaySession } from '../session/leave-play-session';
import type { PlaySession } from '../session/play-session.type';
import type { PlayState } from '../session/play-state.type';
import { beginPlayJoin } from './begin-play-join';
import type { PlayJoinConfig, PlayJoinDeps } from './play-config.type';

const joinPlayLobby = (config: PlayJoinConfig, deps: PlayJoinDeps = {}): PlaySession => {
  let settle: (state: PlayState) => void = () => undefined;
  const ended = new Promise<PlayState>((resolve) => { settle = resolve; });
  const ctx = createPlayContext(config, deps, settle);
  void beginPlayJoin(ctx);
  return {
    get state() { return ctx.state; },
    ended,
    subscribe: (listener) => ctx.listeners.add(listener),
    setReady: (ready) => setPlayReady(ctx, ready),
    report: createReportTools(ctx),
    host: createHostTools(ctx),
    leave: () => leavePlaySession(ctx),
    close: () => closePlaySession(ctx),
  };
};

export { joinPlayLobby };
