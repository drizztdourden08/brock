/* @layer renderer-shell @kind logic */
import { widgetActions } from './widget-actions';
import { widgetWindowId } from './widget-window-id';

const noop = (): void => undefined;

const handleWidgetAction = <T>(kind: string, handler: (data: T, widgetId: string) => void): (() => void) =>
  (widgetWindowId() === null ? widgetActions.register(kind, (data, widgetId) => handler(data as T, widgetId)) : noop);

export { handleWidgetAction };
