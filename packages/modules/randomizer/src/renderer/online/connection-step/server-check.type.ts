/* @layer renderer-shell @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
type ServerCheckPhase = 'idle' | 'checking' | 'done';

interface ServerCheck {
  phase: ServerCheckPhase;
  message: Text | null;
  check(): void;
}

export type { ServerCheck, ServerCheckPhase };
