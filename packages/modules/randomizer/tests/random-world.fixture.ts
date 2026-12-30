/* @layer core @kind test */
import { createRng, itemAt } from '../src/world';
import type { CollectionHooks, Exit, GameWorldDef, Rng, RuleNode } from '../src/world';

const REGION_COUNT = 14;
const SPOTS_PER_REGION = 3;
const EXTRA_EXITS = 16;
const TIERS = ['tier1', 'tier2'];
const PLAIN = ['boat', 'key', 'key', 'key', 'lamp', 'rope', 'hook', 'staff'];
const PROGRESSION = [...PLAIN, 'meter', 'tier', 'tier', 'boots', 'axe', 'map'];

const regionId = (index: number): string => `r${index}`;
const spotId = (region: number, spot: number): string => `r${region}s${spot}`;
const pick = <T>(rng: Rng, list: readonly T[]): T => itemAt(list, rng.int(list.length));

const randomRule = (rng: Rng): RuleNode => {
  const has = (): RuleNode => ({ op: 'has', item: pick(rng, [...PLAIN, ...TIERS, 'axe', 'boots']) });
  const makers: readonly (() => RuleNode)[] = [
    has,
    () => ({ op: 'has', item: 'key', count: 1 + rng.int(3) }),
    () => ({ op: 'all', of: [has(), has()] }),
    () => ({ op: 'any', of: [has(), has()] }),
    () => ({ op: 'region', region: regionId(rng.int(REGION_COUNT)) }),
    () => ({ op: 'any', of: [has(), {
      op: 'placedAt', location: spotId(rng.int(REGION_COUNT), rng.int(SPOTS_PER_REGION)), item: pick(rng, PROGRESSION),
    }] }),
    () => ({ op: 'has', item: `event${rng.int(REGION_COUNT)}` }),
    () => ({ op: 'true' }),
  ];
  return pick(rng, makers)();
};

const randomExits = (rng: Rng): Exit[] => {
  const link = (source: number, target: number, name: string): Exit => (
    { name, source: regionId(source), target: regionId(target) }
  );
  const tree = Array.from({ length: REGION_COUNT - 1 }, (_, at) => link(rng.int(at + 1), at + 1, `tree${at}`));
  const extra = Array.from({ length: EXTRA_EXITS }, (_, at) => (
    link(rng.int(REGION_COUNT), rng.int(REGION_COUNT), `extra${at}`)
  ));
  return [...tree, ...extra];
};

const hooks: CollectionHooks = {
  expandOnCollect: (item, held) => (item === 'tier' && held > 0 ? itemAt(TIERS, Math.min(held, TIERS.length) - 1) : null),
  isUsable: (state, item) => item !== 'staff' || state.has('meter'),
};

const randomWorldDef = (seed: string): GameWorldDef => {
  const rng = createRng(seed);
  const exits = randomExits(rng);
  const regions = Array.from({ length: REGION_COUNT }, (_, at) => ({
    id: regionId(at),
    name: regionId(at),
    locations: Array.from({ length: SPOTS_PER_REGION }, (_spot, spot) => ({ key: spotId(at, spot), region: regionId(at) })),
    events: [{ key: `event${at}`, region: regionId(at) }],
    exits: exits.filter((exit) => exit.source === regionId(at)),
    entrances: exits.filter((exit) => exit.target === regionId(at)),
  }));
  const spots = regions.flatMap(({ locations }) => locations.map(({ key }) => key));
  return {
    game: 'random',
    worldSchema: 'random-world-v1',
    placementSchemas: { current: 'random-placement-v1' },
    optionSchemas: { current: 'random-options-v1' },
    start: regionId(0),
    sweepsEvents: true,
    regions,
    exitRules: new Map(exits.map((exit) => [exit.name, randomRule(rng)])),
    locationRules: new Map(spots.filter(() => rng.int(3) === 0).map((key) => [key, randomRule(rng)])),
    eventRules: new Map(regions.map((_, at) => [`event${at}`, randomRule(rng)])),
    collection: hooks,
    goal: (state) => state.has('lamp') && state.has('tier2'),
    buildPool: () => ({
      progression: [...PROGRESSION],
      rest: Array.from({ length: spots.length - PROGRESSION.length }, (_, at) => `rock${at}`),
      relaxWhenBeatable: rng.int(2) === 0,
    }),
  };
};

export { randomWorldDef };
