/* @layer renderer-shell @kind logic */
import type { DiagnosticsWizardState } from '../../diagnostics-wizard/behavior/useDiagnosticsWizardState';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const buildReportStepLabels = (wizard: DiagnosticsWizardState): readonly Text[] =>
  [msg('input:tester.report.about'), msg('input:tester.report.yourInfo'), ...wizard.stepLabels, msg('input:tester.common.review')];

export { buildReportStepLabels };
