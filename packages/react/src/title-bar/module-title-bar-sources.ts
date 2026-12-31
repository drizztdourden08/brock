/* @layer renderer-shell @kind logic */
import { getAppLog } from '../log/get-app-log';
import type { TitleBarActionSource } from '../modules/renderer-module.type';
import type { TitleBarItemEntry } from './title-bar-item.type';

const moduleTitleBarSources = (now: readonly TitleBarActionSource[], atStart: readonly TitleBarActionSource[], appItems: readonly TitleBarItemEntry[]): TitleBarActionSource[] => {
  const appIds = new Set(appItems.map((item) => item.id));
  return now.filter((source) => {
    if (typeof source === 'function' || atStart.includes(source) || !appIds.has(source.id)) return true;
    getAppLog().log('app', `Title bar action "${source.id}" of a module that came after the start is dropped: the app already uses that id.`, 'warn');
    return false;
  });
};

export { moduleTitleBarSources };
