/* @layer core @kind logic */
import { DECODED_BYTES_PER_SAMPLE } from '../track-memory';
import { DECODED_CHANNELS } from './stream.constants';

const decodedBytesOf = (ctx: BaseAudioContext, seconds: number): number =>
  seconds * ctx.sampleRate * DECODED_CHANNELS * DECODED_BYTES_PER_SAMPLE;

export { decodedBytesOf };
