/* @layer renderer-shell @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { MsuGameConfig } from '../../config';
import type { MsuDebugChannels } from './msu-debug-channels.type';
import type { MsuSoundSource } from './msu-game-sound.type';
import type { MsuPreviewBinding } from './msu-preview-binding.type';
import type { MsuSoundTab } from './msu-sound-tab.type';

interface MsuSlotTitles {
  base: Text;
  extended: Text;
}

interface MsuStudioGame<Ctx = unknown, Target = unknown> {
  config: MsuGameConfig<Ctx>;
  trackName: (trackNum: number) => string;
  baseTrackCount: number;
  extendedTracks: ReadonlySet<number>;
  extendedThreshold: number;
  slotTitles: MsuSlotTitles;
  soundTabs: readonly MsuSoundTab[];
  channelLabels: Record<string, string>;
  channelTags: Record<string, string>;
  channelPorts?: Record<string, string>;
  sounds: MsuSoundSource;
  soundFilterPlaceholder: Text;
  maxCrossfadeSeconds: number;
  previewContext: Ctx;
  preview?: MsuPreviewBinding<Target>;
  debug: MsuDebugChannels;
}

export type { MsuSlotTitles, MsuStudioGame };
