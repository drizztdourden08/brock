/* @layer core @kind logic */
import type { PlayCtx } from './play-context.type';
import type { PlayEvent } from './play-event.type';
import { PLAY_REDUCERS } from './play-reducers.constants';
import type { PlayState } from './play-state.type';

const emitPlayEvent = (ctx: PlayCtx, event: PlayEvent): void => {
  const reduce = PLAY_REDUCERS[event.type] as (state: PlayState, event: PlayEvent) => PlayState;
  ctx.state = reduce(ctx.state, event);
  ctx.listeners.emit(event, ctx.state);
};

export { emitPlayEvent };
