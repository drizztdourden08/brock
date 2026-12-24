/* @layer renderer-shell @kind logic */
import type { WizardStepDef } from '@drizztdourden08/tessera/composites';
import { BUSY_HINTS } from '../diagnostics-wizard.constants';
import type { DiagnosticsStepDefsInput, DiagnosticsValues, WizardStep } from '../diagnostics-wizard.type';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const busyHintOf = (step: WizardStep, text: (value: Text) => string): string | undefined => {
  const hint = BUSY_HINTS[step];
  return hint ? text(hint) : undefined;
};

const diagnosticsStepDefs = (input: DiagnosticsStepDefsInput): WizardStepDef<DiagnosticsValues>[] => {
  const { steps, summaryActions, finishLook, text } = input;
  const last = steps.length - 1;
  return steps.map((info, index): WizardStepDef<DiagnosticsValues> => ({
    id: info.step,
    label: text(info.label),
    busyHint: busyHintOf(info.step, text),
    buttons: {
      ...(index === 0 ? { back: false as const } : {}),
      ...(index === last ? { next: finishLook } : {}),
    },
    ...(info.step === 'summary' ? { extra: () => summaryActions } : {}),
  }));
};

export { diagnosticsStepDefs };
