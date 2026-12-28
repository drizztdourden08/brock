/* @layer renderer-shell @kind logic */
import type { FilesystemPlugin } from './capacitor-plugins.type';
import { fileUrl } from './file-url';

const readByUrl = async (files: FilesystemPlugin, path: string, size: number): Promise<Uint8Array | null> => {
  const url = await fileUrl(files, path);
  if (url === null) return null;
  try {
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) return null;
    const bytes = new Uint8Array(await response.arrayBuffer());
    return bytes.byteLength === size ? bytes : null;
  } catch {
    return null;
  }
};

export { readByUrl };
