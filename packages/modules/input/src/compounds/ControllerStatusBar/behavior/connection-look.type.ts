/* @layer renderer-shell @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { IconifyIcon } from '@iconify/types';

interface ConnectionLook {
  icon: IconifyIcon;
  label: Text;
  tone: 'success';
}

export type { ConnectionLook };
