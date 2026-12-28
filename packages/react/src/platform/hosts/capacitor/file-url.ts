/* @layer renderer-shell @kind logic */
import { capacitorPlugins } from './capacitor-plugins';
import type { FilesystemPlugin } from './capacitor-plugins.type';
import { dataTarget } from './data-target';

const fileUrl = async (files: FilesystemPlugin, path: string): Promise<string | null> => {
  try {
    const { uri } = await files.getUri(dataTarget(path));
    return capacitorPlugins.pageUrl(uri);
  } catch {
    return null;
  }
};

export { fileUrl };
