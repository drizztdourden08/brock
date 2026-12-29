/* @layer electron-main @kind logic */
import { join, relative, sep } from 'node:path';
import { BuildProofRefusal } from './build-proof-refusal';
import type { BuildProofDeps } from './build-proof.type';
import { isInside } from './is-inside';
import { isProgramFile } from './is-program-file';
import { pathSegmentsOf } from './path-segments-of';

const forwardPath = (from: string, to: string): string => relative(from, to).split(sep).join('/');

const isUserData = async (path: string, { userData, files }: BuildProofDeps): Promise<boolean> => {
  const folder = await files.realPath(userData).catch(() => userData);
  return relative(folder, path) === '' || isInside(folder, path);
};

const isAllowed = (path: string, root: string, deps: BuildProofDeps): boolean => {
  const file = forwardPath(root, path);
  const byDefault = isProgramFile(file, forwardPath(deps.root, deps.executable));
  return deps.allows?.(file, byDefault) ?? byDefault;
};

const resolveProgramFile = async (file: string, deps: BuildProofDeps): Promise<string> => {
  const segments = pathSegmentsOf(file);
  const root = await deps.files.realPath(deps.root);
  const path = await deps.files.realPath(join(root, ...segments)).catch(() => {
    throw new BuildProofRefusal('a file is not in the install folder');
  });
  if (!isInside(root, path)) throw new BuildProofRefusal('a file is outside the install folder');
  if (await isUserData(path, deps) || !isAllowed(path, root, deps)) throw new BuildProofRefusal('a file is not a program file');
  if (!await deps.files.isFile(path)) throw new BuildProofRefusal('a range does not name a file');
  return path;
};

export { resolveProgramFile };
