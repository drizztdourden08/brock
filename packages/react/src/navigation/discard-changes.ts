/* @layer renderer-shell @kind logic */
import { isMessageKey } from '@drizztdourden08/brock-core/i18n';
import { TESSERA_STRINGS } from '@drizztdourden08/tessera/primitives';
import { controlSources } from '../app/control-sources';
import { TESSERA_NAMESPACE } from '../i18n/brock-layers.constants';
import type { ConfirmActionOptions } from '../stores/dialog.type';
import { DISCARD_MESSAGE } from './navigation.constants';

const tesseraWord = (name: string, english: string): string => {
  const key = `${TESSERA_NAMESPACE}:common.${name}`;
  if (!isMessageKey(key)) return english;
  const found = controlSources.get().text({ key });
  return found === key || found === `[[${key}]]` ? english : found;
};

const discardChanges = (): ConfirmActionOptions => ({
  title: tesseraWord('unsavedTitle', TESSERA_STRINGS.common.unsavedTitle),
  message: DISCARD_MESSAGE,
  confirmLabel: tesseraWord('discard', TESSERA_STRINGS.common.discard),
  cancelLabel: tesseraWord('keepEditing', TESSERA_STRINGS.common.keepEditing),
  variant: 'danger',
});

export { discardChanges };
