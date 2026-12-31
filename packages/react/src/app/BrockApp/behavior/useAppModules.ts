/* @layer renderer-shell @kind hook */
import { useMemo, useState } from 'react';
import { mergeModules } from '../../../modules/merge-modules';
import { NO_PROBLEMS } from '../../../modules/modules.constants';
import type { CheckedModules } from '../../../modules/module-problem.type';
import type { MergedModules } from '../../../modules/renderer-module.type';
import { useLateModules } from '../../../modules/useLateModules';
import { useModuleProblems } from '../../../modules/useModuleProblems';
import { withoutClashes } from '../../../modules/without-clashes';
import { NO_MODULES, NO_SCREENS } from '../BrockApp.constants';
import type { BrockAppProps } from '../BrockApp.type';

const useAppModules = (props: Pick<BrockAppProps<object>, 'modules' | 'screenTree' | 'screens' | 'onModuleProblem'>): MergedModules => {
  const { modules = NO_MODULES, screenTree, screens = NO_SCREENS, onModuleProblem } = props;
  const guarded = onModuleProblem !== undefined;
  const { kept, problems } = useMemo<CheckedModules>(
    () => (guarded ? withoutClashes(modules, { screenTree, screens }) : { kept: modules, problems: NO_PROBLEMS }),
    [guarded, modules, screenTree, screens],
  );
  useModuleProblems(problems, onModuleProblem);
  useLateModules(kept);
  const merged = useMemo(() => mergeModules(kept), [kept]);
  const [providers] = useState(merged.providers);
  return useMemo(() => ({ ...merged, providers }), [merged, providers]);
};

export { useAppModules };
