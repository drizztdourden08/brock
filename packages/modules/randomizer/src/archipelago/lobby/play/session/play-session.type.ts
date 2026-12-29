/* @layer core @kind types */
import type { Progress, StandingsVisibility } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayLiveTools } from '../live/play-live-tools.type';
import type { PlayPictureTools } from '../picture/play-picture-tools.type';
import type { PlayRelayTools } from '../relay/play-relay-tools.type';
import type { PlaySeekTools } from '../seek/play-seek-tools.type';
import type { PlayTableTools } from '../table/play-table-tools.type';
import type { PlayEvent } from './play-event.type';
import type { PlayState } from './play-state.type';

type PlayListener = (event: PlayEvent, state: PlayState) => void;

type PlayFinish = { timeMs: number; runHash: string };

type PlayRaceOptions = { countdownMs: number; visibility: StandingsVisibility };

type PlayReports = {
  started: () => boolean;
  progress: (progress: Progress) => boolean;
  paused: (paused: boolean) => boolean;
  finished: (finish: PlayFinish) => boolean;
  forfeit: () => boolean;
};

type PlayHostTools = {
  begin: (options: PlayRaceOptions) => boolean;
  cancel: () => boolean;
  end: () => boolean;
  allowLate: (allow: boolean) => boolean;
  removeMember: (member: string, reason?: string) => boolean;
};

type PlaySession = {
  readonly state: PlayState;
  readonly ended: Promise<PlayState>;
  subscribe: (listener: PlayListener) => () => void;
  setReady: (ready: boolean) => boolean;
  report: PlayReports;
  host: PlayHostTools;
  table: PlayTableTools;
  relay: PlayRelayTools;
  seek: PlaySeekTools;
  live: PlayLiveTools;
  pictures: PlayPictureTools;
  leave: () => void;
  close: () => void;
};

export type { PlayFinish, PlayHostTools, PlayListener, PlayRaceOptions, PlayReports, PlaySession };
