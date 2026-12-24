/* @layer renderer-shell @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { controlSources } from '../app/control-sources';
import { getPlatform } from '../platform/get-platform';
import type { DroppedPath, Expanded, PathDropExpand } from './path-drop.type';

const expandDroppedFolders = async (folders: readonly DroppedPath[], expand: PathDropExpand): Promise<Expanded> => {
  const result: Expanded = { entries: [], rejected: [], truncated: false };
  const documents = getPlatform().documents;
  const options = { recursive: expand.recursive === true, extensions: expand.extensions ? [...expand.extensions] : undefined };
  for (const folder of folders) {
    try {
      const listing = await documents?.list(folder.path, options);
      if (!listing) continue;
      result.entries.push(...listing.entries);
      result.truncated ||= listing.truncated;
    } catch {
      result.rejected.push({ name: folder.name, reason: controlSources.get().text(msg('brock-shell:drop.folder-unreadable')) });
    }
  }
  return result;
};

export { expandDroppedFolders };
