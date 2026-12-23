/* @layer core @kind logic */
import type { MsuLayer } from '../types';
import type { TrackAudio } from './stream';
import type { LoadedLayer, LoadFile } from './track-loader.type';

const loadLayers = async (trackLayers: MsuLayer[], loadFile: LoadFile): Promise<LoadedLayer[]> => {
  const layers: LoadedLayer[] = [];
  for (const [layerIndex, layer] of trackLayers.entries()) {
    const loaded = await Promise.all(layer.files.map(async (name) => ({ name, audio: await loadFile(name) })));
    const kept = loaded.filter((e): e is { name: string; audio: TrackAudio } => e.audio !== null);
    if (kept.length > 0) {
      layers.push({ layerIndex, files: kept.map((e) => e.audio), fileNames: kept.map((e) => e.name) });
    }
  }
  return layers;
};

export { loadLayers };
