/* @layer electron-main @kind test */
import { basename } from 'path';
import { describe, expect, it, vi } from 'vitest';
import { resolvePaths } from '../src/main/bootstrap/resolve-paths';

vi.mock('electron', async () => import('./electron-app.fake'));

const namesOf = (sandbox: boolean, own = {}): string[] => {
  const { preload, splashPreload } = resolvePaths(own, sandbox);
  return [preload, splashPreload].map((path) => basename(path));
};

describe('K1 the preload files of a sandboxed app', { tags: ['critical'] }, () => {
  it('are the CommonJS ones, and the module ones without the sandbox', () => {
    expect(namesOf(true)).toEqual(['preload.cjs', 'splash-preload.cjs']);
    expect(namesOf(false).filter((name) => name.endsWith('.cjs'))).toEqual([]);
  });

  it('give way to a path the app names itself', () => {
    expect(namesOf(true, { preload: '/app/own.cjs' })).toEqual(['own.cjs', 'splash-preload.cjs']);
  });
});
