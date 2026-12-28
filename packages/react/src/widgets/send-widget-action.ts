/* @layer renderer-shell @kind logic */
import { hostApi } from '../host/host-api';
import { activeWidget } from './active-widget/active-widget';
import { widgetActions } from './widget-actions';
import { widgetWindowId } from './widget-window-id';

const sendWidgetAction = <T>(kind: string, data?: T): void => {
  const id = widgetWindowId();
  if (id === null) widgetActions.run(activeWidget() ?? '', { kind, data });
  else hostApi()?.sendWidgetAction(id, { kind, data });
};

export { sendWidgetAction };
