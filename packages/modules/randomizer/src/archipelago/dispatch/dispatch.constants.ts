/* @layer core @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const SCOUT_REFUSED = msg('randomizer:notice.refused.no-scouts');
const NO_SLOT_DATA = msg('randomizer:notice.refused.slot-data');
const SLOT_DATA_WARNING = "[Online] Slot data missing or not this world's shape";
const EARLY_CONNECT_WARNING = '[Online] Connected before the data package arrived';
const NO_HINT = 0;

export { EARLY_CONNECT_WARNING, NO_HINT, NO_SLOT_DATA, SCOUT_REFUSED, SLOT_DATA_WARNING };
