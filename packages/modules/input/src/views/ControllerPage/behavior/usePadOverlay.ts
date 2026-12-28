/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useControllerDevices } from '../../../renderer/useControllerDevices';
import { usePadState } from '../../../renderer/usePadState';
import { resolveDeviceFromEntry } from '../../../runtime/resolve-device';
import type { PadOverlayFeed } from '../ControllerPage.type';
import { padToOverlayState } from './pad-to-overlay-state';
import { useOverlaySlots } from './useOverlaySlots';

const usePadOverlay = (deviceKey: string): PadOverlayFeed => {
  const { entries } = useControllerDevices();
  const pad = usePadState(deviceKey);
  const entry = useMemo(() => entries.find((candidate) => candidate.deviceKey === deviceKey), [entries, deviceKey]);
  const resolved = useMemo(
    () => (entry?.status === 'ready' ? resolveDeviceFromEntry(entry) : null),
    [entry],
  );
  const overlay = useOverlaySlots(entry, resolved);
  const overlayState = useMemo(() => padToOverlayState(pad, overlay?.slots ?? []), [pad, overlay]);
  return useMemo(() => ({ entry, resolved, pad, overlay, overlayState }), [entry, resolved, pad, overlay, overlayState]);
};

export { usePadOverlay };
