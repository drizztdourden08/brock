/* @layer renderer-shell @kind logic */
import { bucketHub } from '../screens/conventions/bucket-hub';
import { moduleBucketProblems } from '../screens/conventions/module-bucket-problems';
import { treeIds } from '../screens/conventions/tree-ids';
import type { ScreenDef } from '../screens/screen.type';
import type { CheckedModules, ModuleProblem, ModuleSurroundings } from './module-problem.type';
import type { ModuleBucket, RendererModule } from './renderer-module.type';

const buildProblems = ({ bucket, entries }: ModuleBucket): string[] => {
  try {
    bucketHub(bucket, entries);
    return [];
  } catch (error) {
    return [`the module bucket "${bucket.id}" cannot be built: ${error instanceof Error ? error.message : String(error)}`];
  }
};

const bucketProblems = (added: ModuleBucket, taken: ReadonlySet<string>): string[] => {
  const found = moduleBucketProblems(added, taken);
  return found.length > 0 ? found : buildProblems(added);
};

const screenProblems = (screen: ScreenDef, taken: ReadonlySet<string>): string[] =>
  (taken.has(screen.id) ? [`the module screen "${screen.id}" has the id of a bucket or screen that is already declared`] : []);

const withoutClashes = (modules: readonly RendererModule[], { screenTree, screens }: ModuleSurroundings): CheckedModules => {
  const taken = new Set([...(screenTree ? treeIds(screenTree) : []), ...screens.map((screen) => screen.id)]);
  const problems: ModuleProblem[] = [];

  const accepted = (moduleId: string, id: string, found: readonly string[]): boolean => {
    problems.push(...found.map((text) => ({ moduleId, text })));
    if (found.length > 0) return false;
    taken.add(id);
    return true;
  };

  const kept = modules.map((module): RendererModule => {
    const before = problems.length;
    const buckets = module.buckets?.filter((added) => accepted(module.id, added.bucket.id, bucketProblems(added, taken)));
    const own = module.screens?.filter((screen) => accepted(module.id, screen.id, screenProblems(screen, taken)));
    return problems.length === before ? module : { ...module, buckets, screens: own };
  });

  return { kept: problems.length === 0 ? modules : kept, problems };
};

export { withoutClashes };
