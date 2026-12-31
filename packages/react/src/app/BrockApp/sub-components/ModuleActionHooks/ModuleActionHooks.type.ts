/* @layer renderer-shell @kind types */
import type { TitleBarActionHook, TitleBarActionSource } from '../../../../modules/renderer-module.type';

interface ModuleActionHooksProps {
  sources: readonly TitleBarActionSource[];
}

interface HookedActionProps {
  useAction: TitleBarActionHook;
}

export type { HookedActionProps, ModuleActionHooksProps };
