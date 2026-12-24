/* @layer renderer-shell @kind logic */
import { msg, type Text } from '@drizztdourden08/brock-core/i18n';
import type { SaveArchipelagoFilesResult } from '../../../../ipc/save-files.type';
import { CANCELLED_REASON } from './save-feedback.constants';
import type { SaveFeedback } from './save-feedback.type';

const feedbackOf = (result: SaveArchipelagoFilesResult, notice: Text | undefined): SaveFeedback | null => {
  if (result.ok) {
    const saved = msg('randomizer:files.saved', { count: result.files.length, folder: result.folder });
    return { tone: 'ok', text: saved, ...(notice === undefined ? {} : { notice }) };
  }
  if (result.reason === CANCELLED_REASON) return null;
  return { tone: 'error', text: msg('randomizer:files.not-saved', { reason: result.reason }) };
};

export { feedbackOf };
