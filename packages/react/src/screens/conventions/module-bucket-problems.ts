/* @layer renderer-shell @kind logic */
import type { ModuleBucket } from '../../modules/renderer-module.type';

const moduleBucketProblems = ({ bucket, entries }: ModuleBucket, taken: ReadonlySet<string>): string[] => [
  ...(taken.has(bucket.id) ? [`the module bucket "${bucket.id}" has the id of a bucket or screen that is already declared`] : []),
  ...entries.filter((entry) => entry.bucket !== bucket.id).map((entry) => `the entry "${entry.id}" of the module bucket "${bucket.id}" names the bucket "${entry.bucket}"`),
];

export { moduleBucketProblems };
