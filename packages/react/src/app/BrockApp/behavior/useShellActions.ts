/* @layer renderer-shell @kind hook */
import type { WindowTitleBarAction } from '@drizztdourden08/tessera/composites';
import { useChordLookup } from '../../../commands/useChordLookup';
import { useCommandEnabled } from '../../../commands/useCommandEnabled';
import { useModuleTitleBarActions } from '../../../shell/TitleBar/behavior/useModuleTitleBarActions';
import { useTitleBarActions } from '../../../shell/TitleBar/behavior/useTitleBarActions';
import type { TitleBarSources } from '../../../title-bar/title-bar-sources.type';
import { withActionChord } from '../../../title-bar/with-action-chord';
import { withActionState } from '../../../title-bar/with-action-state';

const useShellActions = (sources: TitleBarSources): WindowTitleBarAction[] => {
  const lookup = useChordLookup();
  const enabled = useCommandEnabled();
  const standard = useTitleBarActions(sources.standard);
  const modules = useModuleTitleBarActions(sources.modules);
  const app = useTitleBarActions(sources.app);
  return [...standard, ...modules, ...app].map((action) => withActionState(withActionChord(action, lookup), enabled));
};

export { useShellActions };
