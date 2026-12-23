/* @layer core @kind logic */
import { MSU1_BYTES_PER_FRAME, MSU1_CHANNELS, MSU1_SAMPLE_RATE } from '../../msu1-format';
import { WAV_BITS_PER_SAMPLE, WAV_HEADER_BYTES, WAV_PCM_FORMAT } from './stream.constants';

const wavHeader = (dataBytes: number): Uint8Array<ArrayBuffer> => {
  const bytes = new Uint8Array(WAV_HEADER_BYTES);
  const view = new DataView(bytes.buffer);
  const text = (at: number, value: string): void => { bytes.set(Array.from(value, (c) => c.charCodeAt(0)), at); };
  text(0, 'RIFF');
  view.setUint32(4, WAV_HEADER_BYTES - 8 + dataBytes, true);
  text(8, 'WAVEfmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, WAV_PCM_FORMAT, true);
  view.setUint16(22, MSU1_CHANNELS, true);
  view.setUint32(24, MSU1_SAMPLE_RATE, true);
  view.setUint32(28, MSU1_SAMPLE_RATE * MSU1_BYTES_PER_FRAME, true);
  view.setUint16(32, MSU1_BYTES_PER_FRAME, true);
  view.setUint16(34, WAV_BITS_PER_SAMPLE, true);
  text(36, 'data');
  view.setUint32(40, dataBytes, true);
  return bytes;
};

export { wavHeader };
