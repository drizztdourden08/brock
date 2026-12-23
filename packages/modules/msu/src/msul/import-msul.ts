/* @layer core @kind logic */
import { isZip, unzip } from '../archive';
import { MSUL_MANIFEST_NAME } from '../manifest-io';
import type { MsulPack } from './import-msul.type';
import { parsePackJson } from './parse-pack-json';

const isManifest = (name: string): boolean => name === MSUL_MANIFEST_NAME;

const readManifestText = async (bytes: Uint8Array): Promise<string | null> => {
  let text: string | null = null;
  try {
    await unzip(bytes, {
      accept: isManifest,
      onEntry: (entry) => { text ??= new TextDecoder().decode(entry.bytes); },
    });
  } catch {
    throw new Error('This pack could not be opened. The archive appears to be incomplete or damaged.');
  }
  return text;
};

const readMsulPack = async (bytes: Uint8Array): Promise<MsulPack> => {
  if (!isZip(bytes)) {
    throw new Error('That file is not a layered MSU pack. A .msul file is an archive, and this one is not.');
  }
  const text = await readManifestText(bytes);
  if (text === null) {
    throw new Error(`This archive has no ${MSUL_MANIFEST_NAME}, so it is not a layered MSU pack.`);
  }
  return {
    manifest: parsePackJson(text),
    walkFiles: (onEntry) => unzip(bytes, { accept: (name) => !isManifest(name), onEntry }),
  };
};

export { readMsulPack };
