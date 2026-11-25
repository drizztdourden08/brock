/* @layer tooling-scripts @kind logic */
import { startPrewarm } from './prewarm.mjs';

const electronAppDirs = (worktree, ctx) => [...new Set(Object.values(ctx.targets).filter((target) => target.kind === 'electron').map((target) => target.appDir(worktree)))];

/**
 * @returns {import('@drizztdourden08/standards/thread/types').AfterCreateStep} starts the background prewarm of each electron app
 */
const prewarmStep = () => ({
  name: 'prewarm',
  run: (worktree, { ctx, warm }) => {
    if (warm) return;
    for (const dir of electronAppDirs(worktree, ctx)) startPrewarm(dir, ctx.log);
  },
});

export { prewarmStep };
