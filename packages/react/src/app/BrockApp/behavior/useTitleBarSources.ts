/* @layer renderer-shell @kind hook */
import { useMemo, useState } from 'react';
import { JOB_BAR_ID } from '../../../jobs/jobs.constants';
import type { TitleBarActionSource } from '../../../modules/renderer-module.type';
import { appTitleBarSources } from '../../../title-bar/app-title-bar-sources';
import type { TitleBarActionsMenu, TitleBarItemEntry } from '../../../title-bar/title-bar-item.type';
import { moduleTitleBarSources } from '../../../title-bar/module-title-bar-sources';
import type { TitleBarSources } from '../../../title-bar/title-bar-sources.type';
import { STANDARD } from './useTitleBarSources.constants';

const idsOf = (sources: readonly TitleBarActionSource[]): string[] => sources.flatMap((source) => (typeof source === 'function' ? [] : [source.id]));

const useTitleBarSources = (moduleSources: readonly TitleBarActionSource[], appItems: readonly TitleBarItemEntry[], menu?: TitleBarActionsMenu): TitleBarSources => {
  const [atStart] = useState(moduleSources);
  const app = useMemo(() => appTitleBarSources(appItems, [JOB_BAR_ID, ...idsOf([...STANDARD, ...atStart])], menu), [atStart, appItems, menu]);
  const modules = useMemo(() => moduleTitleBarSources(moduleSources, atStart, appItems), [moduleSources, atStart, appItems]);
  return useMemo(() => ({ standard: STANDARD, modules, app }), [modules, app]);
};

export { useTitleBarSources };
