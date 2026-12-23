/* @layer core @kind logic */
import { durationOf, sampleRateOf } from '../stream';
import type { TrackAudio } from '../stream';

const loopStartOf = (audio: TrackAudio, override: number | undefined): number => {
  const { loopSample } = audio;
  return Math.min(override ?? (loopSample > 0 ? loopSample / sampleRateOf(audio) : 0), durationOf(audio));
};

export { loopStartOf };
