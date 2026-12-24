/* @layer renderer-shell @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { ArchipelagoConnection } from '../../../augment';

interface OnlineConnectionApi {
  connection: ArchipelagoConnection;
  patch(fields: ArchipelagoConnection): Promise<Text | null>;
}

export type { OnlineConnectionApi };
