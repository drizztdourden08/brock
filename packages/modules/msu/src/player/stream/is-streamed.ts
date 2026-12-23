/* @layer core @kind logic */
import type { StreamedAudio, TrackAudio } from './stream.type';

const isStreamed = (audio: TrackAudio): audio is StreamedAudio => 'url' in audio;

export { isStreamed };
