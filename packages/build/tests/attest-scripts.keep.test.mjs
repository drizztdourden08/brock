/* @layer tooling-scripts @kind test */
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { BUNDLE_SCRIPT, LIST_SCRIPT, SLOT_BUNDLE_SCRIPT } from '../src/release/attest-scripts.mjs';
import { removeTempRepos, tempRepo } from './temp-repo.mjs';

afterEach(removeTempRepos);

const PATHS = 'upload/*.zip\nupload/**/*.zip';

const release = () => tempRepo({
  'upload/b.zip': 'b',
  'upload/a.zip': 'a',
  'upload/a.zip.sigstore.json': 'old',
  'upload/sub/c.zip': 'c',
  'upload/notes.txt': 'n',
});

const runScript = (script, cwd, env) => {
  const tools = tempRepo({ 'step.cjs': script, 'output.txt': '' });
  const result = spawnSync(process.execPath, [join(tools, 'step.cjs')], {
    cwd, encoding: 'utf8', windowsHide: true, env: { ...process.env, RUNNER_TEMP: tools, GITHUB_OUTPUT: join(tools, 'output.txt'), ...env },
  });
  return { ...result, tools, output: readFileSync(join(tools, 'output.txt'), 'utf8') };
};

describe('K2 the attest scripts run on Node, so macOS bash 3.2 runs them too', { tags: ['critical'] }, () => {
  it('lists each matched release file once, in order, without the bundles', () => {
    const root = release();
    const run = runScript(LIST_SCRIPT, root, { ATTEST_PATHS: PATHS });
    expect(run.status).toBe(0);
    expect(run.output).toBe('file-1=upload/a.zip\nfile-2=upload/b.zip\nfile-3=upload/sub/c.zip\n');
    expect(readFileSync(join(run.tools, 'brock-attest-files.txt'), 'utf8')).toBe('upload/a.zip\nupload/b.zip\nupload/sub/c.zip\n');
  });

  it('fails the step when no file matches', () => {
    const run = runScript(LIST_SCRIPT, release(), { ATTEST_PATHS: 'upload/*.dmg' });
    expect(run.status).toBe(1);
    expect(run.stdout).toContain('::error::No file matches workflows.attest.paths.');
  });

  it('writes one shared bundle next to every matched file', () => {
    const root = release();
    writeFileSync(join(root, 'bundle.json'), 'shared');
    const run = runScript(BUNDLE_SCRIPT, root, { ATTEST_PATHS: PATHS, BUNDLE_PATH: join(root, 'bundle.json') });
    expect(run.status).toBe(0);
    for (const file of ['a.zip', 'b.zip', 'sub/c.zip']) expect(readFileSync(join(root, 'upload', `${file}.sigstore.json`), 'utf8')).toBe('shared');
    expect(existsSync(join(root, 'upload', 'notes.txt.sigstore.json'))).toBe(false);
  });

  it('writes each slot bundle next to its own listed file', () => {
    const root = release();
    const list = runScript(LIST_SCRIPT, root, { ATTEST_PATHS: PATHS });
    const bundles = Object.fromEntries([1, 2, 3].map((slot) => {
      writeFileSync(join(root, `bundle-${slot}.json`), `slot ${slot}`);
      return [`BUNDLE_${slot}`, join(root, `bundle-${slot}.json`)];
    }));
    const tools = list.tools;
    const run = spawnSync(process.execPath, ['-e', SLOT_BUNDLE_SCRIPT], { cwd: root, encoding: 'utf8', windowsHide: true, env: { ...process.env, RUNNER_TEMP: tools, ...bundles } });
    expect(run.status).toBe(0);
    expect(readFileSync(join(root, 'upload', 'sub', 'c.zip.sigstore.json'), 'utf8')).toBe('slot 3');
    expect(readFileSync(join(root, 'upload', 'a.zip.sigstore.json'), 'utf8')).toBe('slot 1');
  });
});
