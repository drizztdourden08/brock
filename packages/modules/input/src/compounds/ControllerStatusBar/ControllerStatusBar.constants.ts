/* @layer renderer-shell @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import usbIcon from '@iconify-icons/lucide/usb';
import bluetoothIcon from '@iconify-icons/lucide/bluetooth';
import cableIcon from '@iconify-icons/lucide/cable';
import wifiIcon from '@iconify-icons/lucide/wifi';
import vibrateIcon from '@iconify-icons/lucide/vibrate';
import gyroIcon from '@iconify-icons/lucide/rotate-3d';
import detectedIcon from '@iconify-icons/lucide/circle-check';

const BUS_ICON = { usb: usbIcon, bluetooth: bluetoothIcon, unknown: null } as const;
const BUS_LABEL = { usb: 'USB', bluetooth: 'Bluetooth', unknown: null } as const;
const CONNECTION_ICON = { wired: cableIcon, wireless: wifiIcon, unknown: null } as const;
const CONNECTION_LABEL = { wired: msg('input:status.wired'), wireless: msg('input:status.wireless'), unknown: null } as const;

const CAPABILITY_ICON = { rumble: vibrateIcon, gyro: gyroIcon } as const;
const PRESENT_LABEL = { rumble: msg('input:controller.rumble'), gyro: msg('input:controller.gyro') } as const;
const ABSENT_LABEL = { rumble: msg('input:status.noRumble'), gyro: msg('input:status.noGyro') } as const;
const DETECTED_ICON = detectedIcon;
const DETECTED_LABEL = msg('input:status.detected');
const NOT_DETECTED_LABEL = msg('input:status.notDetected');

export {
  ABSENT_LABEL, BUS_ICON, BUS_LABEL, CAPABILITY_ICON, CONNECTION_ICON, CONNECTION_LABEL, DETECTED_ICON, DETECTED_LABEL,
  NOT_DETECTED_LABEL, PRESENT_LABEL,
};
