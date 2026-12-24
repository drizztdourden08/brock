/* @layer renderer-shell @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ArchipelagoConnection } from '../../../augment';
import type { RoomMessage } from '../../../archipelago';

const NO_MESSAGES: readonly RoomMessage[] = [];
const NO_SLOT_NAME_REASON = msg('randomizer:slot-name.invalid');
const NO_PROFILE_REASON = msg('randomizer:online.no-profile');
const NO_CONNECTION: ArchipelagoConnection = {};

export { NO_MESSAGES, NO_SLOT_NAME_REASON, NO_PROFILE_REASON, NO_CONNECTION };
