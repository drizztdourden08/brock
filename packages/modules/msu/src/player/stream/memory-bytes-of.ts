/* @layer core @kind logic */
import { DECODED_BYTES_PER_SAMPLE } from '../track-memory';
import { isStreamed } from './is-streamed';
import type { TrackAudio } from './stream.type';

const memoryBytesOf = (audio: TrackAudio): number =>
  (isStreamed(audio) ? audio.byteLength : audio.buffer.length * audio.buffer.numberOfChannels * DECODED_BYTES_PER_SAMPLE);

export { memoryBytesOf };
