/* @layer renderer-shell @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import { Icon as IconifyIcon } from '@iconify/react/offline';
import vibrateIcon from '@iconify-icons/lucide/vibrate';
import gyroIcon from '@iconify-icons/lucide/rotate-3d';
import { Status } from '@drizztdourden08/tessera/primitives';
import { BUS_ICON, BUS_LABEL } from '../ControllerStatusBar/ControllerStatusBar.constants';
import type { ControllerCapabilityBadgesProps } from './ControllerCapabilityBadges.type';

const ControllerCapabilityBadges = (props: ControllerCapabilityBadgesProps) => {
  const { busType, hasRumble, hasGyro } = props;
  const text = useText();
  const busIcon = busType ? BUS_ICON[busType] : null;
  const busLabel = busType ? BUS_LABEL[busType] : null;

  return (
    <>
      {busIcon && busLabel && (
        <Status tone="neutral" title={busLabel}>
          <IconifyIcon icon={busIcon} width={12} height={12} />
        </Status>
      )}
      {hasRumble && (
        <Status tone="neutral" title={text(msg('input:controller.rumble'))}>
          <IconifyIcon icon={vibrateIcon} width={12} height={12} />
        </Status>
      )}
      {hasGyro && (
        <Status tone="neutral" title={text(msg('input:controller.gyro'))}>
          <IconifyIcon icon={gyroIcon} width={12} height={12} />
        </Status>
      )}
    </>
  );
};

export { ControllerCapabilityBadges };
