/* @layer renderer-shell @kind logic */
import type { DiagnosticsWizardState } from '../diagnostics-wizard.type';

const layoutDeviceName = (wizard: DiagnosticsWizardState): string | undefined => (
  wizard.capturedLayout?.resolved.name ?? wizard.selectedChooser?.name ?? wizard.selectedChooser?.product
);

export { layoutDeviceName };
