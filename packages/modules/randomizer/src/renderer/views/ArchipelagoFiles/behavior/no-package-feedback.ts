/* @layer renderer-shell @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SaveFeedback } from './save-feedback.type';

const noPackageFeedback = (apVersion: string, supported: readonly string[]): SaveFeedback => ({
  tone: 'error',
  text: msg('randomizer:files.no-package', { ap: apVersion, versions: supported.join(', ') }),
});

export { noPackageFeedback };
