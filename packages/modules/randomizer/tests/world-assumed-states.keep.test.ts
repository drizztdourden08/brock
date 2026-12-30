/* @layer core @kind test */
import { describe, expect, it } from 'vitest';
import { createAssumedState, createCollectionState, createRng, itemAt } from '../src/world';
import type { AssumedState } from '../src/world';
import { createWorldFromDef } from '../src/world/define/create-world-from-def';
import { assumedStatesOf } from '../src/world/fill/assumed-states-of';
import { randomWorldDef } from './random-world.fixture';
import { toyWorldDef } from './toy-world.fixture';

const WORLD_COUNT = 60;

const readingOf = ({ state, collectedLocations }: AssumedState) => ({
  held: [...state.progItems].sort(),
  collected: [...collectedLocations].sort(),
  regions: [...state.world.regions.keys()].filter((region) => state.canReachRegion(region)),
});

const expectSameStates = (seed: string): void => {
  const def = randomWorldDef(seed);
  const world = createWorldFromDef(def, { seed });
  const rng = createRng(`${seed}-fill`);
  const items = rng.shuffle(def.buildPool({ request: { seed }, rng, world }).progression);
  const spots = rng.shuffle([...world.locationsByKey.keys()]);
  const assumedItems = items.splice(0, 2);
  const assumedWith = assumedStatesOf(world, assumedItems, items);
  while (items.length > 0) {
    const item = itemAt(items, items.length - 1);
    items.pop();
    const plain = createAssumedState(world, [...assumedItems, ...items]);
    expect(readingOf(assumedWith(items.length))).toEqual(readingOf(plain));
    world.placedItems.set(itemAt(spots, items.length), item);
  }
};

describe('assumed states', { tags: ['critical'] }, () => {
  it('holds the same as a state built from nothing, at every step of a fill', () => {
    for (let index = 0; index < WORLD_COUNT; index += 1) expectSameStates(`random-${index}`);
  });

  it('sees a path that a new placement opens', () => {
    const world = createWorldFromDef(toyWorldDef({
      exitRules: new Map([['to-forest', { op: 'placedAt', location: 'l1', item: 'rock' }]]),
    }), { seed: 'placed' });
    const assumedWith = assumedStatesOf(world, [], ['key', 'boat']);
    expect(assumedWith(2).state.canReachRegion('forest')).toBe(false);
    expect(assumedWith(1).state.canReachRegion('forest')).toBe(false);
    world.placedItems.set('l1', 'rock');
    expect(assumedWith(1).state.canReachRegion('forest')).toBe(true);
  });

  it('closes a region again when its item is removed', () => {
    const state = createCollectionState(createWorldFromDef(toyWorldDef(), { seed: 'remove' }));
    state.collect('key');
    expect(state.canReachRegion('forest')).toBe(true);
    state.remove('key');
    expect(state.canReachRegion('forest')).toBe(false);
  });
});
