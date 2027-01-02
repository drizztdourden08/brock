/* @layer core @kind logic */
import { MSU1_BYTES_PER_FRAME, MSU1_HEADER_BYTES, MSU1_SAMPLE_RATE, msu1FrameCount } from '../../msu1-format';
import { hasMsu1Magic } from '../decode/parse-msu1';
import { decodedBytesOf } from './decoded-bytes-of';
import type { LocatedRequest, StreamedAudio } from './stream.type';
import { wavHeader } from './wav-header';

const openMsu1 = async (request: LocatedRequest): Promise<StreamedAudio | null> => {
  const { ctx, address, overBytes } = request;
  const frames = msu1FrameCount(address.byteLength);
  if (decodedBytesOf(ctx, frames / MSU1_SAMPLE_RATE) <= overBytes) return null;

  const response = await fetch(address.url, { cache: 'no-store' });
  if (!response.ok) return null;
  const file = await response.blob();
  const head = new Uint8Array(await file.slice(0, MSU1_HEADER_BYTES).arrayBuffer());
  if (file.size !== address.byteLength || !hasMsu1Magic(head)) return null;

  const dataBytes = frames * MSU1_BYTES_PER_FRAME;
  const loop = new DataView(head.buffer).getUint32(4, true);
  const pcm = file.slice(MSU1_HEADER_BYTES, MSU1_HEADER_BYTES + dataBytes);
  const wav = new Blob([wavHeader(dataBytes), pcm], { type: 'audio/wav' });
  return {
    url: URL.createObjectURL(wav),
    durationSeconds: frames / MSU1_SAMPLE_RATE,
    loopSample: loop <= frames ? loop : 0,
    sampleRate: MSU1_SAMPLE_RATE,
    byteLength: wav.size,
  };
};

const prepareLocatedMsu1 = (request: LocatedRequest): Promise<StreamedAudio | null> => openMsu1(request).catch(() => null);

export { prepareLocatedMsu1 };
