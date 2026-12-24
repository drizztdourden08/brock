/* @layer core @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { ConnectionState } from '../network/network-status.type';

interface ConnectionUpdate {
  state: ConnectionState;
  slotName?: string;
  error?: Text | readonly Text[];
}

export type { ConnectionUpdate };
