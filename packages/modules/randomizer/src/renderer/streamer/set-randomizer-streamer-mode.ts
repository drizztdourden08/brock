/* @layer renderer-shell @kind logic */
import { useStreamerModeStore } from './behavior/useStreamerModeStore';

const setRandomizerStreamerMode = (on: boolean): void => {
  useStreamerModeStore.getState().setStreamerMode(on);
};

export { setRandomizerStreamerMode };
