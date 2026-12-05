/* @layer tooling-scripts @kind test */
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { LOCKFILE_ARGS, needsRegistryLockfile, registryLockfileStep } from '../src/upgrade/registry-lockfile.mjs';

const made = [];
const worktree = (hook) => {
  const dir = mkdtempSync(join(tmpdir(), 'brock-lockfile-'));
  made.push(dir);
  mkdirSync(dir, { recursive: true });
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
