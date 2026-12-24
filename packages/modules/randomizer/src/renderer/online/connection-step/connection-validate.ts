/* @layer renderer-shell @kind logic */
import type { ProfileWizardValues } from '@drizztdourden08/brock-react';
import { APP_TEXT } from '../../app-text/app-text.constants';
import { useRandomizerGameStore } from '../../game-registry/behavior/useRandomizerGameStore';
import { formOf } from '../../wizard/form-of';
import { ONLINE_MODE } from '../online-mode.constants';
import { connectionProblem } from './connection-problem';
import { connectionValuesOf } from './connection-values-of';
import { gameConnectionView } from './game-connection-view';

const connectionValidate = (values: ProfileWizardValues): string | null => {
  const { mode } = formOf(values);
  const view = gameConnectionView(useRandomizerGameStore.getState().game, mode);
  if (view?.validate) return view.validate(connectionValuesOf(values), values);
  const problem = mode === ONLINE_MODE ? connectionProblem(values) : null;
  return problem === null ? null : APP_TEXT.current(problem);
};

export { connectionValidate };
