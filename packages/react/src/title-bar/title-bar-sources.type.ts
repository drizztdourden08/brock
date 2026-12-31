/* @layer renderer-shell @kind types */
import type { TitleBarActionHook, TitleBarActionSource } from '../modules/renderer-module.type';
import type { TitleBarActionDef } from './title-bar-action.type';

interface TitleBarSources {
  standard: readonly TitleBarActionSource[];
  modules: readonly TitleBarActionSource[];
  app: readonly TitleBarActionSource[];
}

type HookedActions = ReadonlyMap<TitleBarActionHook, TitleBarActionDef | null>;

interface HookedActionsState {
  actions: HookedActions;
  put: (hook: TitleBarActionHook, action: TitleBarActionDef | null) => void;
  drop: (hook: TitleBarActionHook) => void;
}

export type { HookedActionsState, TitleBarSources };
