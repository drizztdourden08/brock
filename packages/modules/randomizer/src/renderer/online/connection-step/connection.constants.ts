/* @layer renderer-shell @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ConnectionForm } from './connection-form.type';

const CONNECTION_STEP_ID = 'randomizer-connection';
const CONNECTION_SLICE = 'randomizerConnection';
const DEFAULT_PORT = '38281';
const NO_SLOT_NAME = msg('randomizer:slot-name.missing');

const initialConnection = (): ConnectionForm => ({ host: '', port: DEFAULT_PORT, slotName: '', password: '', deathLink: false });

export { CONNECTION_STEP_ID, CONNECTION_SLICE, NO_SLOT_NAME, initialConnection };
