/* @layer core @kind types */
import type { AssumedState } from './assumed-state.type';
import type { World } from './world.type';

interface AssumedStep<W extends World = World> {
  held: number;
  assumed: AssumedState<W>;
}

export type { AssumedStep };
