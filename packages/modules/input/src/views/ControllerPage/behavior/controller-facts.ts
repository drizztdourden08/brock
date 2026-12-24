/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { FactsPanelGroup } from '@drizztdourden08/tessera/composites';
import type { ControllerPageModel } from '../ControllerPage.type';

const hex2 = (value: number): string => `0x${value.toString(16).padStart(2, '0')}`;

const reportOf = ({ state }: ControllerPageModel): string | undefined => {
  const size = state.rawBytes?.length;
  if (state.reportId == null || size === undefined) return undefined;
  return `${hex2(state.reportId)}, ${size} B`;
};

const controllerFacts = (page: ControllerPageModel, text: (value: Text) => string): readonly FactsPanelGroup[] => {
  const { entry, resolved, idLabel, calibration } = page;
  const report = reportOf(page);
  return [
    [
      { label: text(msg('input:controller.fact.vidPid')), value: idLabel, mono: true, copyable: true },
      ...(entry.guid ? [{ label: text(msg('input:controller.fact.guid')), value: entry.guid, mono: true, copyable: true }] : []),
    ],
    [
      { label: text(msg('input:controller.fact.interface')), value: 'HID' },
      ...(resolved ? [{ label: text(msg('input:controller.fact.inputs')), value: `${resolved.controls.length}` }] : []),
      ...(report ? [{ label: text(msg('input:controller.fact.report')), value: report, mono: true }] : []),
      {
        label: text(msg('input:controller.fact.mapping')),
        value: text(msg(entry.mapping ? 'input:controller.fact.mappingCustom' : 'input:controller.fact.mappingBuiltIn')),
      },
      {
        label: text(msg('input:controller.fact.sticks')),
        value: text(msg(calibration.existingStickCal ? 'input:controller.fact.sticksCalibrated' : 'input:controller.fact.sticksFactory')),
      },
    ],
  ];
};

export { controllerFacts };
