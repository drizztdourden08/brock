/* @layer renderer-shell @kind hook */
import { useEffect, useRef } from 'react';
import { getAppLog } from '../log/get-app-log';
import type { ModuleProblem, OnModuleProblem } from './module-problem.type';

const keyOf = ({ moduleId, text }: ModuleProblem): string => JSON.stringify([moduleId, text]);

const useModuleProblems = (problems: readonly ModuleProblem[], onProblem: OnModuleProblem | undefined): void => {
  const told = useRef<ReadonlySet<string>>(new Set());
  const tell = useRef(onProblem);
  useEffect(() => { tell.current = onProblem; }, [onProblem]);

  useEffect(() => {
    const fresh = problems.filter((problem) => !told.current.has(keyOf(problem)));
    told.current = new Set(problems.map(keyOf));
    for (const { moduleId, text } of fresh) {
      getAppLog().log('app', `Module "${moduleId}": ${text}. This part is left out.`, 'error');
      tell.current?.(moduleId, text);
    }
  }, [problems]);
};

export { useModuleProblems };
