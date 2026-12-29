/* @layer core @kind test */
import { mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { BuildProofRequest } from '../src/ipc/build-proof.type';
import type { BuildProofDeps } from '../src/main/build-proof/build-proof.type';
import { originalBuildFiles } from '../src/main/build-proof/original-build-files';

const ASAR_BYTES = Buffer.from('0123456789abcdefghij');

const writeInstall = async (base: string): Promise<BuildProofDeps> => {
  const root = join(base, 'install');
  const userData = join(root, 'data');
  const outside = join(base, 'outside');
  await Promise.all([join(root, 'resources'), userData, outside].map((folder) => mkdir(folder, { recursive: true })));
  await writeFile(join(root, 'resources', 'app.asar'), ASAR_BYTES);
  await writeFile(join(root, 'notes.txt'), 'notes');
  await writeFile(join(userData, 'save.dat'), 'secret');
  await writeFile(join(outside, 'other.dll'), 'other');
  await symlink(outside, join(root, 'resources', 'away'), 'junction');
  await symlink(userData, join(root, 'resources', 'mine'), 'junction');
  return { packaged: true, root, userData, executable: join(root, 'app'), files: originalBuildFiles };
};

const createInstall = async (): Promise<{ deps: BuildProofDeps; remove: () => Promise<void> }> => {
  const base = await mkdtemp(join(tmpdir(), 'brock-build-proof-'));
  const deps = await writeInstall(base);
  const remove = async (): Promise<void> => {
    await Promise.all(['away', 'mine'].map((link) => rm(join(deps.root, 'resources', link), { force: true, recursive: false })));
    await rm(base, { recursive: true, force: true });
  };
  return { deps, remove };
};

const challengeOf = (file: string, offset = 0, length = 4): BuildProofRequest => ({
  id: 'challenge-1', nonce: 'nonce-1', ranges: [{ file, offset, length }],
});

export { ASAR_BYTES, challengeOf, createInstall };
