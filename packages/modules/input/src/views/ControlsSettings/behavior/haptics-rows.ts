/* @layer renderer-components @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SettingsSectionRow } from '@drizztdourden08/tessera/composites';
import type { ResolvedControlsLabels } from '../ControlsSettings.type';

const hapticsRows = (
  haptics: { enabled: boolean; onChange: (on: boolean) => void },
  labels: ResolvedControlsLabels,
  text: (value: Text) => string,
): SettingsSectionRow[] => [
  {
    id: 'haptics',
    title: labels.hapticsTitle,
    description: labels.hapticsDescription,
    keywords: text(msg('input:controls.hapticsKeywords')),
    input: { kind: 'toggle', value: haptics.enabled, onChange: haptics.onChange },
  },
];

export { hapticsRows };
