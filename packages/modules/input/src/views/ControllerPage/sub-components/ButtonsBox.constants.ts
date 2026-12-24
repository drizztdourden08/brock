/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const BUTTON_TABS = [
  { id: 'buttons', label: msg('input:controller.buttons.title') },
  { id: 'raw', label: msg('input:controller.buttons.raw') },
] as const;

export { BUTTON_TABS };
