/* @layer core @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';

interface LinkController {
  begin(): void;
  markConnected(): void;
  fail(message: Text | readonly Text[], logLine?: string): void;
  close(): void;
}

export type { LinkController };
