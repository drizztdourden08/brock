/* @layer renderer-shell @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
interface ServerSetupDraft {
  serverUrl: string;
  slotName: string;
  password: string;
}

interface ServerSetupForm {
  draft: ServerSetupDraft;
  set(field: keyof ServerSetupDraft, value: string): void;
  slotError: Text | null;
  canApply: boolean;
  applyError: Text | null;
  apply(): void;
}

export type { ServerSetupDraft, ServerSetupForm };
