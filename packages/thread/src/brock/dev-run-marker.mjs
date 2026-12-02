/* @layer tooling-scripts @kind logic */
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * @param {string} appDir the app root
 * @param {import('node:child_process').ChildProcess} child the dev process
 * @returns {import('node:child_process').ChildProcess} the same child, marked
 */
const markDevRun = (appDir, child) => {
  if (!child.pid) return child;
  const dist = join(appDir, 'dist');
  const file = join(dist, '.brock-dev.json');
  mkdirSync(dist, { recursive: true });
  writeFileSync(file, JSON.stringify({ pid: child.pid, startedAt: new Date().toISOString() }));
  child.once('exit', () => rmSync(file, { force: true }));
  return child;
};

export { markDevRun };
