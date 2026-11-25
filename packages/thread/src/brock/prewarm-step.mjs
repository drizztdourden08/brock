/* @layer tooling-scripts @kind logic */
import { flag } from '../cli/thread-args.mjs';
import { startPrewarm } from './prewarm.mjs';

const electronAppDirs = (worktree, ctx) => [...new Set(Object.values(ctx.targets).filter((target) => target.kind === 'electron').map((target) => target.appDir(worktree)))];

/**
 * @returns {import('../workspace/workspace.type.mjs').AfterCreateStep} warms the build cache of every electron app of a new worktree
 */
const prewarmStep = () => ({
  name: 'prewarm',
  run: (worktree, { ctx, warm }) => {
    if (flag(worktree.options ?? {}, 'skip-install') || warm) return;
    for (const dir of electronAppDirs(worktree, ctx)) startPrewarm(dir, ctx.log);
  },
});

export { prewarmStep };
