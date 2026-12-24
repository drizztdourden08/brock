/* @layer renderer-shell @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { controlSources } from '../app/control-sources';
import type { ContextMenuContext } from '../context-menu/context-menu.type';
import { TOOLBAR_TEXT } from './toolbar.constants';
import { useToolbarLayoutStore } from './useToolbarLayoutStore';

const toolbarMenuLabel = (context: ContextMenuContext): string => {
  const found = useToolbarLayoutStore.getState().definitions.find((definition) => definition.id === context.data);
  return controlSources.get().text(found === undefined ? TOOLBAR_TEXT.toolbar : msg('brock-shell:toolbar.named', { name: found.label }));
};

export { toolbarMenuLabel };
