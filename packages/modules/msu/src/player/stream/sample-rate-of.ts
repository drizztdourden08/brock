/* @layer core @kind logic */
import { isStreamed } from './is-streamed';
import type { TrackAudio } from './stream.type';

const sampleRateOf = (audio: TrackAudio): number => (isStreamed(audio) ? audio.sampleRate : audio.buffer.sampleRate);

export { sampleRateOf };
