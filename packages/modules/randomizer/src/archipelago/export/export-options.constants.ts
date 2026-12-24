/* @layer core @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { englishText } from '../../text/english-text';
import type { ExportedOption } from './export.type';

const WHOLE_NUMBER = /^\d+$/;

const PACKAGE_ROWS: readonly ExportedOption[] = [
  {
    key: 'seed_text', type: 'text', displayName: 'Seed', default: '', locked: false,
    description: englishText(msg('randomizer:export.seedText.description')),
  },
  {
    key: 'pre_rolled', type: 'dict', displayName: 'Pre-rolled values', default: {}, locked: false,
    description: englishText(msg('randomizer:export.preRolled.description')),
  },
];

export { PACKAGE_ROWS, WHOLE_NUMBER };
