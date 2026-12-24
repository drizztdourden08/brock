/* @layer renderer-shell @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { IconifyIcon } from '@iconify/types';
import type { ConnectionLook } from './connection-look.type';

const lookOf = (icon: IconifyIcon | null, label: Text | null): ConnectionLook | null =>
  (icon && label ? { icon, label, tone: 'success' } : null);

export { lookOf };
