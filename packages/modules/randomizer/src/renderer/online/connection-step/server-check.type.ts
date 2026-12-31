/* @layer renderer-shell @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';

interface ServerAnswer {
  ok: boolean;
  message: Text;
}

interface CheckedForm {
  form: string;
  answer: ServerAnswer | null;
}

interface ServerCheck {
  checking: boolean;
  answer: ServerAnswer | null;
  check(): void;
}

export type { CheckedForm, ServerCheck };
