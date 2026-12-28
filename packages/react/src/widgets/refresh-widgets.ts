/* @layer renderer-shell @kind logic */
import { useWidgetRegistryStore } from './useWidgetRegistryStore';

const refreshWidgets = (): void => useWidgetRegistryStore.getState().refresh();

export { refreshWidgets };
