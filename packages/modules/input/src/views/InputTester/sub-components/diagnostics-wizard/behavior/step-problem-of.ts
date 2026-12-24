/* @layer renderer-shell @kind logic */
import { PROBLEMS } from '../diagnostics-wizard.constants';
import type { ProblemSource } from '../diagnostics-wizard.type';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const introProblem = (wizard: ProblemSource): Text | null => {
  if (wizard.releaseStatus === 'pending') return PROBLEMS.releasing;
  if (wizard.releaseStatus === 'error') return PROBLEMS.releaseFailed;
  if (wizard.preselected && wizard.deviceKey === null) return PROBLEMS.missingPad;
  return null;
};

const stepProblemOf = (wizard: ProblemSource, capturedCount: number): Text | null => {
  switch (wizard.step) {
    case 'intro': return introProblem(wizard);
    case 'choose-controller': return wizard.deviceKey === null ? PROBLEMS.pickPad : null;
    case 'byte-capture': return capturedCount === 0 ? PROBLEMS.needCapture : null;
    case 'positional-capture': return wizard.restoreStatus === 'done' ? null : PROBLEMS.restoring;
    case 'summary': return null;
  }
};

export { stepProblemOf };
