/* @layer renderer-shell @kind hook */
import type { WindowTitleBarAction } from '@drizztdourden08/tessera/composites';
import { useText } from '../../../i18n/useText';
import type { TitleBarActionSource } from '../../../modules/renderer-module.type';
import { resolveTitleBarAction } from '../../../title-bar/resolve-title-bar-action';
import { useHookedActionsStore } from '../../../title-bar/useHookedActionsStore';

const useModuleTitleBarActions = (sources: readonly TitleBarActionSource[]): WindowTitleBarAction[] => {
  const text = useText();
  const hooked = useHookedActionsStore((s) => s.actions);
  return sources.flatMap((source) => {
    const action = typeof source === 'function' ? hooked.get(source) ?? null : source;
    return action === null ? [] : [resolveTitleBarAction(action, text)];
  });
};

export { useModuleTitleBarActions };
