/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { controllerCardInfo } from '../../../runtime/controller-card-info';
import { lookupGlyph } from '../../../renderer/lookup-glyph';
import { useGlyphSourceStore } from '../../../renderer/useGlyphSourceStore';
import { useControllerDevices } from '../../../renderer/useControllerDevices';
import { padDisplayName } from '../../../controller-names/pad-display-name';
import type { ControllerPageModel } from '../ControllerPage.type';
import { useControllerCalibration } from './useControllerCalibration';
import { useControllerInputState } from './useControllerInputState';
import { usePadOverlay } from './usePadOverlay';

const useControllerPage = (deviceKey: string): ControllerPageModel | null => {
  const { groups, addMapping } = useControllerDevices();
  const { entry, resolved, pad, overlay, overlayState } = usePadOverlay(deviceKey);
  const state = useControllerInputState(deviceKey);
  const calibration = useControllerCalibration(deviceKey);
  const glyphSources = useGlyphSourceStore((store) => store.sources);

  const adapterPort = useMemo(() => {
    const group = groups.find((candidate) => candidate.ports.some((port) => port.deviceKey === deviceKey));
    return group?.isAdapter ? (group.ports.find((port) => port.deviceKey === deviceKey)?.portNumber ?? null) : null;
  }, [groups, deviceKey]);

  return useMemo(() => {
    if (!entry) return null;
    const info = controllerCardInfo(entry);
    return {
      deviceKey, entry, resolved, state, pad, overlay, overlayState, calibration, addMapping, adapterPort,
      name: padDisplayName(entry),
      idLabel: `${info.vendorId}:${info.productId}`,
      brandIcon: lookupGlyph(glyphSources, (source) => source.controller?.(info.deviceFamily)),
    };
  }, [deviceKey, entry, resolved, state, pad, overlay, overlayState, calibration, addMapping, adapterPort, glyphSources]);
};

export { useControllerPage };
