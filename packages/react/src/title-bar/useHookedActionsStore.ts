/* @layer renderer-shell @kind hook */
import { create } from 'zustand';
import type { HookedActionsState } from './title-bar-sources.type';

const useHookedActionsStore = create<HookedActionsState>()((set) => ({
  actions: new Map(),
  put: (hook, action) => set(({ actions }) => (actions.get(hook) === action && actions.has(hook) ? { actions } : { actions: new Map([...actions, [hook, action]]) })),
  drop: (hook) => set(({ actions }) => ({ actions: new Map([...actions].filter(([known]) => known !== hook)) })),
}));

export { useHookedActionsStore };
