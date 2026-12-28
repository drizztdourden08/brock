/* @layer renderer-shell @kind logic */
import { useWidgetRelayStore } from './useWidgetRelayStore';

const subscribeWidgetSlice = <T>(kind: string, fn: (data: T) => void): (() => void) => {
  const current = useWidgetRelayStore.getState().slices[kind];
  if (current !== undefined) fn(current as T);
  return useWidgetRelayStore.subscribe((state, prev) => {
    const next = state.slices[kind];
    if (next !== undefined && next !== prev.slices[kind]) fn(next as T);
  });
};

export { subscribeWidgetSlice };
