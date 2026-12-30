/* @layer core @kind logic */
import { createCollectionState } from '../state';
import { sweepPlacedItems } from './sweep-placed-items';
import type { AssumedState, CollectionState, KeysOf, World } from '../types';

const createAssumedState = <W extends World>(
  world: W, assumedItems: Iterable<KeysOf<W>['item']>, from?: AssumedState<W>,
): AssumedState<W> => {
  const state = createCollectionState(world, from?.state) as CollectionState<W>;
  for (const item of assumedItems) state.collect(item);
  const collectedLocations = new Set<KeysOf<W>['location']>(from?.collectedLocations);
  const assumed: AssumedState<W> = { state, collectedLocations };
  sweepPlacedItems(assumed);
  return assumed;
};

export { createAssumedState };
