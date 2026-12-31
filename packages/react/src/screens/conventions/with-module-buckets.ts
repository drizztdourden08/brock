/* @layer renderer-shell @kind logic */
import { uniqueById } from '../../collections/unique-by-id';
import type { ModuleBucket } from '../../modules/renderer-module.type';
import { buildSearchIndex } from '../../search/build-search-index';
import { entrySeed } from '../../search/seeds/entry-seed';
import type { IndexEntry } from '../../search/search.type';
import { bucketHub } from './bucket-hub';
import { moduleBucketProblems } from './module-bucket-problems';
import type { ScreenTree } from './screen-tree.type';
import { treeIds } from './tree-ids';

const problemsOf = (tree: ScreenTree, buckets: readonly ModuleBucket[]): string[] => {
  const taken = new Set(treeIds(tree));
  return buckets.flatMap((added) => {
    const problems = moduleBucketProblems(added, taken);
    taken.add(added.bucket.id);
    return problems;
  });
};

const searchOf = ({ bucket, entries }: ModuleBucket): IndexEntry[] =>
  buildSearchIndex({ buckets: [bucket], home: bucket.id }, entries.flatMap(entrySeed));

const withModuleBuckets = (tree: ScreenTree, buckets: readonly ModuleBucket[]): ScreenTree => {
  if (buckets.length === 0) return tree;
  const problems = problemsOf(tree, buckets);
  if (problems.length > 0) throw new Error(`modules: ${problems.join('; ')}.`);
  return {
    ...tree,
    config: { ...tree.config, buckets: [...tree.config.buckets, ...buckets.map(({ bucket }) => bucket)] },
    hubs: [...tree.hubs, ...buckets.map(({ bucket, entries }) => bucketHub(bucket, entries))],
    search: uniqueById([...tree.search, ...buckets.flatMap(searchOf)]),
  };
};

export { withModuleBuckets };
