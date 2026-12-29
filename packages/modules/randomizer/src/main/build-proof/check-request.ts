/* @layer electron-main @kind logic */
import type { BuildRange } from '@drizztdourden08/archipelia-lobby-protocol';
import type { BuildProofRequest } from '../../ipc/build-proof.type';
import { BuildProofRefusal } from './build-proof-refusal';
import { MAX_RANGE_BYTES, MAX_RANGES, MAX_TOTAL_BYTES } from './build-proof.constants';

const isRange = (range: BuildRange | null | undefined): boolean => (
  typeof range?.file === 'string'
  && Number.isSafeInteger(range.offset) && range.offset >= 0
  && Number.isSafeInteger(range.length) && range.length > 0 && range.length <= MAX_RANGE_BYTES
);

const isChallenge = (request: BuildProofRequest | null | undefined): boolean => (
  typeof request?.id === 'string' && typeof request.nonce === 'string' && Array.isArray(request.ranges)
);

const checkRequest = (request: BuildProofRequest, maxTotalBytes: number = MAX_TOTAL_BYTES): void => {
  if (!isChallenge(request)) throw new BuildProofRefusal('the challenge is not valid');
  const { ranges } = request;
  if (ranges.length === 0 || ranges.length > MAX_RANGES) throw new BuildProofRefusal('the number of ranges is not allowed');
  if (!ranges.every(isRange)) throw new BuildProofRefusal('a range is not valid');
  const total = ranges.reduce((sum, range) => sum + range.length, 0);
  if (total > Math.min(maxTotalBytes, MAX_TOTAL_BYTES)) throw new BuildProofRefusal('the challenge asks for too many bytes');
};

export { checkRequest };
