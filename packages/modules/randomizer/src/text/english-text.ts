/* @layer core @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { APP_TEXT } from './app-text.constants';
import { ENGLISH } from './english-text.constants';

const englishText = (value: Text): string => {
  const english = ENGLISH.text(value);
  return typeof value !== 'string' && english === value.key ? APP_TEXT.current(value) : english;
};

export { englishText };
