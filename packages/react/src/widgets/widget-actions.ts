/* @layer renderer-shell @kind logic */
import type { WidgetAction } from '@drizztdourden08/brock-core';
import { hostApi } from '../host/host-api';
import { getAppLog } from '../log/get-app-log';
import type { WidgetActionHandler } from './widget.type';

const handlers = new Map<string, WidgetActionHandler>();
let listening = false;

const run = (widgetId: string, { kind, data }: WidgetAction): void => {
  const handler = handlers.get(kind);
  if (handler) handler(data, widgetId);
  else getAppLog().log('app', `Widget action "${kind}" from "${widgetId}" dropped: no handler`, 'warn');
};

const listen = (): void => {
  const api = hostApi();
  if (listening || !api) return;
  listening = true;
  api.onWidgetAction(run);
};

const register = (kind: string, handler: WidgetActionHandler): (() => void) => {
  handlers.set(kind, handler);
  listen();
  return () => {
    if (handlers.get(kind) === handler) handlers.delete(kind);
  };
};

const widgetActions = { listen, register, run };

export { widgetActions };
