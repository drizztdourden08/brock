/* @layer core @kind logic */
import type { FileStore } from '../platform/ports/file-store.type';

const sameBytes = (a: Uint8Array, b: Uint8Array | null): boolean => b !== null && a.length === b.length && a.every((byte, i) => byte === b[i]);

const keepCorruptJson = async (files: FileStore, path: string, bytes: Uint8Array, reason: string): Promise<void> => {
  if (bytes.length === 0) {
    console.error(`[json-store] ${path} is empty; left it in place and using the fallback`);
    return;
  }
  const copy = `${path}.corrupt-${Date.now()}`;
  try {
    await files.writeBytes(copy, bytes);
    if (!sameBytes(bytes, await files.readBytes(copy))) throw new Error(`the copy at ${copy} does not hold the same bytes`);
    if (!sameBytes(bytes, await files.readBytes(path))) return;
    await files.remove(path);
    console.error(`[json-store] ${path} does not parse (${reason}); kept a copy at ${copy} and using the fallback`);
  } catch (error) {
    console.error(`[json-store] ${path} does not parse (${reason}) and could not be moved aside: ${String(error)}`);
  }
};

export { keepCorruptJson };
