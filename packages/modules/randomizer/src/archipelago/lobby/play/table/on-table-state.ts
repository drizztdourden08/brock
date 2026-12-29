/* @layer core @kind logic */
import type { TableState } from '@drizztdourden08/archipelia-lobby-protocol';
import { emitPlayEvent } from '../session/emit-play-event';
import type { PlayCtx } from '../session/play-context.type';
import { tableOf } from './table-of';

const onTableState = (ctx: PlayCtx, { keeper, kinds }: TableState): void => {
  const table = { ...tableOf(ctx.state.table), keeper: keeper ?? null, kinds };
  emitPlayEvent(ctx, { type: 'table', table });
};

export { onTableState };
