/* @layer renderer-shell @kind constants */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { englishText } from '../../text/english-text';

const APP_TEXT: { current: (value: Text) => string } = { current: englishText };

export { APP_TEXT };
