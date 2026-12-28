/* @layer core @kind types */
import type { MsuGameConfig } from '../config';
import type { MsuPackManifest } from '../types';
import type { LoadBytes, LocateTrack } from './track-loader';
import type { TrackMemoryOptions } from './track-memory';

interface MsuEngineOptions<Ctx = unknown> {
  ctx: BaseAudioContext;
  destination: AudioNode;
  manifest: MsuPackManifest;
  loadBytes: LoadBytes;
  locateTrack?: LocateTrack;
  memory?: TrackMemoryOptions;
  config: MsuGameConfig<Ctx>;
  variant?: string;
  musicVolume: () => number;
  sfxVolume?: () => number;
  ambientVolume?: () => number;
  resumeEnabled?: () => boolean;
  resetAtTitle?: () => boolean;
  onError?: (message: string) => void;
  onReset?: () => void;
  onTrack?: (trackNum: number, layerCount: number, resumed: boolean) => void;
  onAmbient?: (soundId: number, layerCount: number, resumed: boolean) => void;
}

export type { MsuEngineOptions };
