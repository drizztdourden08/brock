/* @layer renderer-shell @kind hook */
import { useState } from 'react';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { requireHostApi, useText } from '@drizztdourden08/brock-react';
import { worldPackageFor } from '../../../archipelia';
import { DIALOG_TITLE } from '../ArchipelagoFiles.constants';
import type { ArchipelagoFilesProps } from '../ArchipelagoFiles.type';
import { noPackageFeedback } from './no-package-feedback';
import { feedbackOf } from './save-feedback';
import type { SaveFeedback } from './save-feedback.type';

const useSaveArchipelagoFiles = (source: ArchipelagoFilesProps) => {
  const text = useText();
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<SaveFeedback | null>(null);

  const save = async (): Promise<void> => {
    setSaving(true);
    setFeedback(null);
    try {
      const apworld = await worldPackageFor(source.apVersion);
      if (apworld === null) {
        setFeedback(noPackageFeedback(source.apVersion, source.supportedVersions));
        return;
      }
      const { slotName, yaml, notice } = source.fileOf();
      const result = await requireHostApi().randomizer.saveArchipelagoFiles({ slotName, yaml, apworld, moduleName: source.moduleName, title: text(DIALOG_TITLE) });
      setFeedback(feedbackOf(result, notice));
    } catch (err) {
      setFeedback({ tone: 'error', text: msg('randomizer:files.not-saved', { reason: err instanceof Error ? err.message : String(err) }) });
    } finally {
      setSaving(false);
    }
  };

  return { saving, feedback, save };
};

export { useSaveArchipelagoFiles };
