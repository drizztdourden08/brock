/* @layer core @kind logic */
import { MSU1_HEADER_BYTES, MSU1_SAMPLE_RATE, MSU1_BYTES_PER_FRAME } from '../../../msu1-format';
import type { Msu1Audio } from './parse-msu1.type';
import { PCM_FRAMES_PER_STEP, PCM_SAMPLE_SCALE } from './parse-msu1.constants';
import { createPacer } from '../../pace';
import { hasMsu1Magic } from './has-msu1-magic';

const parseMsu1 = async (bytes: Uint8Array): Promise<Msu1Audio> => {
  if (!hasMsu1Magic(bytes)) throw new Error('Not an MSU-1 file: missing MSU1 magic');

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const loopSample = view.getUint32(4, true);
  const frames = Math.floor((bytes.byteLength - MSU1_HEADER_BYTES) / MSU1_BYTES_PER_FRAME);

  const left = new Float32Array(frames);
  const right = new Float32Array(frames);
  const rest = createPacer();
  for (let from = 0; from < frames; from += PCM_FRAMES_PER_STEP) {
    const to = Math.min(from + PCM_FRAMES_PER_STEP, frames);
    let offset = MSU1_HEADER_BYTES + from * MSU1_BYTES_PER_FRAME;
    for (let i = from; i < to; i += 1) {
      left[i] = view.getInt16(offset, true) / PCM_SAMPLE_SCALE;
      right[i] = view.getInt16(offset + 2, true) / PCM_SAMPLE_SCALE;
      offset += MSU1_BYTES_PER_FRAME;
    }
    await rest();
  }

  return { channels: [left, right], loopSample: loopSample <= frames ? loopSample : 0, sampleRate: MSU1_SAMPLE_RATE };
};

export { parseMsu1 };
