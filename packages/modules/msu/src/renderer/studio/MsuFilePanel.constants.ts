/* @layer renderer-shell @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
const EMPTY_PACK = msg('msu:files.addFirst');

const NO_USES: string[] = [];

const COLUMNS: Text[] = [
  msg('msu:files.column.name'), msg('msu:files.column.format'), msg('msu:files.column.size'), msg('msu:files.column.length'),
  msg('msu:files.column.rate'), msg('msu:files.column.repeats'), msg('msu:files.column.playedBy'), '',
];

export { COLUMNS, EMPTY_PACK, NO_USES };
