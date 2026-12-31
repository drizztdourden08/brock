/* @layer renderer-shell @kind component */
import { memo, useLayoutEffect } from 'react';
import type { TitleBarActionHook } from '../../../../modules/renderer-module.type';
import { useHookedActionsStore } from '../../../../title-bar/useHookedActionsStore';
import { hookKeys } from '../../../../title-bar/hook-keys';
import type { HookedActionProps, ModuleActionHooksProps } from './ModuleActionHooks.type';

const HookedAction = memo((props: HookedActionProps) => {
  const { useAction } = props;
  const action = useAction();
  useLayoutEffect(() => useHookedActionsStore.getState().put(useAction, action), [useAction, action]);
  useLayoutEffect(() => () => useHookedActionsStore.getState().drop(useAction), [useAction]);
  return null;
});

const ModuleActionHooks = (props: ModuleActionHooksProps) => {
  const { sources } = props;
  const hooks = [...new Set(sources.filter((source): source is TitleBarActionHook => typeof source === 'function'))];
  return hooks.map((hook) => <HookedAction key={hookKeys.of(hook)} useAction={hook} />);
};

export { ModuleActionHooks };
