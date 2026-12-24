/* @layer core @kind constants */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { ENGLISH } from './english-text.constants';

const APP_TEXT: { current: (value: Text) => string } = { current: (value) => ENGLISH.text(value) };

export { APP_TEXT };
