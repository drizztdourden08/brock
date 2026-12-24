/* @layer renderer-shell @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
interface SaveFeedback {
  tone: 'ok' | 'error';
  text: Text;
  notice?: Text;
}

export type { SaveFeedback };
