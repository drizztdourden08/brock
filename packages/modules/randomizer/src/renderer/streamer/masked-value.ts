/* @layer renderer-shell @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { useStreamerModeStore } from './behavior/useStreamerModeStore';
import { HIDDEN_TEXT } from './streamer-mode.constants';

const maskedValue = (value: string, text: (value: Text) => string): string =>
  (useStreamerModeStore.getState().streamerMode && value !== '' ? text(HIDDEN_TEXT) : value);

export { maskedValue };
