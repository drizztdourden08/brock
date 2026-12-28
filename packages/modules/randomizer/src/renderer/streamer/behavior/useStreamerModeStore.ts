/* @layer renderer-shell @kind logic */
import { create } from 'zustand';
import type { StreamerModeState } from '../streamer-mode.type';

const useStreamerModeStore = create<StreamerModeState>((set) => ({
  streamerMode: false,
  setStreamerMode: (streamerMode) => set({ streamerMode }),
}));

export { useStreamerModeStore };
