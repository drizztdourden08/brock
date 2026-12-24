/* @layer renderer-shell @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
interface ArchipelagoPlayerFile {
  slotName: string;
  yaml: string;
  notice?: Text;
}

interface ArchipelagoFilesSource {
  apVersion: string;
  supportedVersions: readonly string[];
  moduleName: string;
  fileOf(): ArchipelagoPlayerFile;
}

type ArchipelagoFilesProps = ArchipelagoFilesSource;

export type { ArchipelagoFilesProps, ArchipelagoFilesSource, ArchipelagoPlayerFile };
