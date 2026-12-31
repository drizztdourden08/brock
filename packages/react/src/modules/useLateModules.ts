/* @layer renderer-shell @kind hook */
import { useEffect, useRef, useState } from 'react';
import { getAppLog } from '../log/get-app-log';
import { START_ONLY_PARTS } from './modules.constants';
import type { RendererModule } from './renderer-module.type';

const useLateModules = (modules: readonly RendererModule[]): void => {
  const [startIds] = useState(() => new Set(modules.map((module) => module.id)));
  const warned = useRef(new Set<string>());

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    for (const module of modules) {
      if (startIds.has(module.id) || warned.current.has(module.id)) continue;
      const ignored = START_ONLY_PARTS.filter((part) => module[part] !== undefined);
      if (ignored.length === 0) continue;
      warned.current.add(module.id);
      getAppLog().log('app', `Module "${module.id}" came after the start, so its ${ignored.join(', ')} is ignored until the next start.`, 'warn');
    }
  }, [modules, startIds]);
};

export { useLateModules };
