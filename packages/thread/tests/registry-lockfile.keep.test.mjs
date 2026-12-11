/* @layer tooling-scripts @kind test */
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { LOCKFILE_ARGS, needsRegistryLockfile, registryLockfileStep } from '../src/upgrade/registry-lockfile.mjs';
import { runStepsThen } from '../src/upgrade/run-steps.mjs';

const made = [];
const worktree = (hook) => {
  const dir = mkdtempSync(join(tmpdir(), 'brock-lockfile-'));
  made.push(dir);
  if (hook !== null) writeFileSync(join(dir, '.pnpmfile.cjs'), hook);
  return dir;
};

afterEach(() => {
  for (const dir of made.splice(0)) rmSync(dir, { force: true, recursive: true });
});

describe('K1 the upgrade commits a lockfile from the registry', { tags: ['critical'] }, () => {
  it('rebuilds the lockfile without the localpkg hook when the worktree has one', () => {
    expect(needsRegistryLockfile(worktree('// localpkg: generated\n'), { mode: 'registry' })).toBe(true);
    expect(LOCKFILE_ARGS).toEqual(['install', '--lockfile-only', '--ignore-pnpmfile', '--no-frozen-lockfile']);
  });

  it('leaves the lockfile alone with no hook, a hook of the app, or a linked Brock', () => {
    expect(needsRegistryLockfile(worktree(null), { mode: 'registry' })).toBe(false);
    expect(needsRegistryLockfile(worktree('module.exports = {};\n'), { mode: 'registry' })).toBe(false);
    expect(needsRegistryLockfile(worktree('// localpkg: generated\n'), { mode: 'link' })).toBe(false);
  });

  it('skips the step when the lockfile needs nothing', () => {
    const step = registryLockfileStep({ path: worktree(null), plan: { mode: 'registry' } });
    expect(step.run()).toBeNull();
  });
});

describe('K1 the lockfile step runs after a red gate', { tags: ['critical'] }, () => {
  it('rebuilds the lockfile even when a gate step failed, and keeps the first failure', () => {
    const ran = [];
    const step = (name, code) => ({ name, run: () => { ran.push(name); return code; } });
    const { results, failed } = runStepsThen([step('lint', 0), step('review', 1), step('icons', 0)], step('lockfile', 0), () => {});
    expect(ran).toEqual(['lint', 'review', 'lockfile']);
    expect(failed).toBe('review');
    expect(results.map((result) => `${result.name}: ${result.status}`)).toEqual(['lint: passed', 'review: failed', 'icons: not run', 'lockfile: passed']);
  });
});
