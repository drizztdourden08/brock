/* @layer core @kind logic */
import { isOpuzName } from '../decode/decode-audio-file/is-opuz-name';
import { hasMsu1Magic } from '../decode/parse-msu1';
import { hasOpuzMagic } from '../decode/parse-opuz';
import { mediaCandidate } from './media-candidate';
import { msu1Candidate } from './msu1-candidate';
import { opuzCandidate } from './opuz-candidate';
import type { StreamCandidate } from './stream.type';

const streamCandidate = (fileName: string, bytes: Uint8Array, sampleRate: number): StreamCandidate => {
  if (hasMsu1Magic(bytes)) return msu1Candidate(bytes);
  if (hasOpuzMagic(bytes) || isOpuzName(fileName)) return opuzCandidate(bytes);
  return mediaCandidate(fileName, bytes, sampleRate);
};

export { streamCandidate };
