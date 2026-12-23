/* @layer core @kind logic */
import JSZip from 'jszip';
import type { UnzipOptions } from './unzip.type';

const baseName = (path: string): string => path.split('/').pop() ?? path;

const unzip = async (bytes: Uint8Array, options: UnzipOptions): Promise<number> => {
  const { accept = () => true, onEntry } = options;
  const zip = await JSZip.loadAsync(bytes);
  const wanted = Object.values(zip.files).filter((entry) => !entry.dir && accept(baseName(entry.name)));
  for (const [index, entry] of wanted.entries()) {
    await onEntry({ name: baseName(entry.name), bytes: await entry.async('uint8array') }, index + 1, wanted.length);
  }
  return wanted.length;
};

export { unzip };
