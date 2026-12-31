/* @layer tooling-scripts @kind test */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { build } from 'vite';
import { afterEach, describe, expect, it } from 'vitest';
import { tempTree } from './temp-tree.mjs';
import { preloadBuild } from '../src/build-options/preload-build.mjs';

const { tempDir, put, cleanup } = tempTree('brock-sandboxed-preload-');

afterEach(cleanup);

const buildPreloads = async (files) => {
  const root = tempDir();
  put(root, 'package.json', JSON.stringify({ name: 'fixture-app', type: 'module' }));
  for (const [name, text] of Object.entries(files)) put(root, name, text);
  const entry = { preload: join(root, 'preload.js'), 'splash-preload': join(root, 'splash.js') };
  const { lib, rollupOptions } = preloadBuild({ sandboxed: true, entry, externalizeDeps: {}, rollupOptions: {} });
  const outDir = join(root, 'out');
  await build({
    root, configFile: false, logLevel: 'silent',
    build: { outDir, minify: false, ssr: true, lib, rollupOptions: { ...rollupOptions, external: ['electron', 'path', 'node:url'] } },
    ssr: { noExternal: true },
  });
  return { names: readdirSync(outDir).sort(), read: (name) => readFileSync(join(outDir, name), 'utf8') };
};

const SPLASH = "import { ipcRenderer } from 'electron';\nipcRenderer.send('splash');\n";

describe('K1 the preload of a sandboxed window', { tags: ['critical'] }, () => {
  it('builds each preload as one CommonJS file with its packages inside', async () => {
    const { names, read } = await buildPreloads({
      'node_modules/names/package.json': JSON.stringify({ name: 'names', type: 'module', main: 'index.js' }),
      'node_modules/names/index.js': "export const channel = 'from-the-package';\n",
      'preload.js': "import { ipcRenderer } from 'electron';\nimport { fileURLToPath } from 'node:url';\nimport { channel } from 'names';\nipcRenderer.send(channel, fileURLToPath);\n",
      'splash.js': SPLASH,
    });
    expect(names).toEqual(['preload.cjs', 'splash-preload.cjs']);
    expect(read('preload.cjs')).toContain('from-the-package');
    expect(read('preload.cjs')).toMatch(/require\("electron"\)/);
    expect(read('preload.cjs')).not.toMatch(/^import /m);
  });

  it('fails the build on a Node module and names the preload that loads it', async () => {
    const files = { 'preload.js': "import { parse } from 'path';\nconsole.log(parse('a'));\n", 'splash.js': SPLASH };
    await expect(buildPreloads(files)).rejects.toThrow(/preload\.cjs loads "path"/);
  });

  it('fails the build on code both preloads share, since a sandboxed preload cannot load a second file', async () => {
    const shared = "import { shared } from './shared.js';\nconsole.log(shared);\n";
    const files = { 'shared.js': "export const shared = ['a'];\n", 'preload.js': shared, 'splash.js': shared };
    await expect(buildPreloads(files)).rejects.toThrow(/preload\.cjs loads "shared-/);
  });

  it('leaves the preload of an app without the sandbox as it was', () => {
    const entry = { preload: 'electron/preload.ts' };
    const externalizeDeps = { exclude: [] };
    const rollupOptions = { plugins: [] };
    expect(preloadBuild({ sandboxed: false, entry, externalizeDeps, rollupOptions })).toEqual({ externalizeDeps, rollupOptions, lib: { entry } });
  });
});
