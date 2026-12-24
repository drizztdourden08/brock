/* @layer renderer-shell @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { IconifyIcon } from '@iconify/types';
import type { ControllerBusType, ControllerConnectionState } from '../../device.type';
import type { StatusTone } from '@drizztdourden08/tessera/primitives';

interface ControllerStatusBarProps {
  busType?: ControllerBusType;
  connectionState?: ControllerConnectionState;
  hasRumble?: boolean;
  hasGyro?: boolean;
  idLabel?: string;
  detected?: boolean;
  showAbsent?: boolean;
}

interface StatusItemProps {
  icon: IconifyIcon;
  label: string;
  tone: StatusTone;
  dim?: boolean;
}

type StatusItemModel = Omit<StatusItemProps, 'label'> & { label: Text };

export type { ControllerStatusBarProps, StatusItemModel, StatusItemProps };
