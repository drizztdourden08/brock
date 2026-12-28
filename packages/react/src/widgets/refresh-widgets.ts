/* @layer renderer-shell @kind logic */
import { useWidgetRegistryStore } from './useWidgetRegistryStore';

/** Reads every widget definition again, for one whose fields changed after start. */
const refreshWidgets = (): void => useWidgetRegistryStore.getState().refresh();

export { refreshWidgets };
