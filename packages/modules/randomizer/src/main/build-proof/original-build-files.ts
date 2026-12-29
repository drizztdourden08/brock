/* @layer electron-main @kind logic */
import * as nodeFs from 'node:fs';
import { createRequire } from 'node:module';
import type { BuildFiles } from './build-proof.type';

// Electron's fs shows app.asar as a folder. original-fs reads the file itself. Plain Node has only fs.
const rawFs = (): typeof nodeFs => (
  process.versions.electron === undefined ? nodeFs : createRequire(import.meta.url)('original-fs') as typeof nodeFs
);

const readAt: BuildFiles['readAt'] = async (path, offset, length) => {
  const handle = await rawFs().promises.open(path, 'r');
  try {
    const bytes = new Uint8Array(length);
    let filled = 0;
    let got = -1;
    while (filled < length && got !== 0) {
      got = (await handle.read(bytes, filled, length - filled, offset + filled)).bytesRead;
      filled += got;
    }
    return bytes.subarray(0, filled);
  } finally {
    await handle.close();
  }
};

const originalBuildFiles: BuildFiles = {
  realPath: (path) => rawFs().promises.realpath(path),
  isFile: (path) => rawFs().promises.stat(path).then((stats) => stats.isFile()),
  readAt,
};

export { originalBuildFiles };
