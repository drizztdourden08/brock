/* @layer core @kind logic */
import { createAssumedState } from './create-assumed-state';
import type { AssumedState, AssumedStep, KeysOf, World } from '../types';

const assumedStatesOf = <W extends World>(
  world: W, assumedItems: readonly KeysOf<W>['item'][], items: readonly KeysOf<W>['item'][],
): ((count: number) => AssumedState<W>) => {
  const steps: AssumedStep<W>[] = [];
  const grow = (from: AssumedStep<W>, held: number): AssumedStep<W> => (
    { held, assumed: createAssumedState(world, items.slice(from.held, held), from.assumed) }
  );
  const nearest = (count: number): AssumedStep<W> => {
    while ((steps.at(-1)?.held ?? 0) > count) steps.pop();
    const kept = steps.at(-1);
    if (kept !== undefined) return kept;
    const first = { held: 0, assumed: createAssumedState(world, assumedItems) };
    steps.push(first);
    return first;
  };
  return (count) => {
    let near = nearest(count);
    while (count - near.held > 1) {
      near = grow(near, near.held + Math.ceil((count - near.held) / 2));
      steps.push(near);
    }
    return grow(near, count).assumed;
  };
};

export { assumedStatesOf };
