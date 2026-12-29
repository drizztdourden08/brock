/* @layer electron-main @kind logic */
import { extname } from 'node:path';
import { PROGRAM_EXTENSIONS, PROGRAM_FOLDERS } from './build-proof.constants';

const isProgramFile = (file: string, executable: string): boolean => {
  const [first = '', ...rest] = file.split('/');
  if (rest.length > 0) return PROGRAM_FOLDERS.includes(first.toLowerCase());
  return file === executable || PROGRAM_EXTENSIONS.includes(extname(file).toLowerCase());
};

export { isProgramFile };
