/* @layer core @kind logic */
import { isStreamed } from './is-streamed';
import type { TrackAudio } from './stream.type';

const durationOf = (audio: TrackAudio): number => (isStreamed(audio) ? audio.durationSeconds : audio.buffer.duration);

export { durationOf };
