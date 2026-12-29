/* @layer electron-main @kind logic */
import { isAbsolute, relative, sep } from 'node:path';

const isInside = (folder: string, path: string): boolean => {
  const rest = relative(folder, path);
  return rest !== '' && rest !== '..' && !rest.startsWith(`..${sep}`) && !isAbsolute(rest);
};

export { isInside };
