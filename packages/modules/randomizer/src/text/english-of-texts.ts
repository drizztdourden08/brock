/* @layer core @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { LOG_PREFIX } from '../archipelago/messages/connection-notices.constants';
import { englishText } from './english-text';
import { textsOf } from './texts-of';

const englishOfTexts = (value: Text | readonly Text[]): string =>
  textsOf(value).map((text) => englishText(text).replace(LOG_PREFIX, '')).join(' ');

export { englishOfTexts };
