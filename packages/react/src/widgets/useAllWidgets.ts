/* @layer renderer-shell @kind hook */
import { useMemo } from 'react';
import { uniqueById } from '../collections/unique-by-id';
import { BUILT_IN_WIDGETS } from './built-in-widgets.constants';
import { useWidgetRegistryStore } from './useWidgetRegistryStore';
import type { WidgetDef } from './widget.type';

const useAllWidgets = (widgets: readonly WidgetDef[]): WidgetDef[] => {
  const registered = useWidgetRegistryStore((s) => s.registered);
  return useMemo(() => uniqueById([...BUILT_IN_WIDGETS, ...widgets, ...registered]), [widgets, registered]);
};

export { useAllWidgets };
