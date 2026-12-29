/* @layer electron-main @kind logic */
import { rangesProofOf } from '@drizztdourden08/archipelia-lobby-protocol';
import type { BuildRange } from '@drizztdourden08/archipelia-lobby-protocol';
import type { BuildProofRequest, BuildProofResult } from '../../ipc/build-proof.type';
import { BuildProofRefusal } from './build-proof-refusal';
import type { BuildProofDeps } from './build-proof.type';
import { checkRequest } from './check-request';
import { resolveProgramFile } from './resolve-program-file';

const readRangeWith = (deps: BuildProofDeps) => async ({ file, offset, length }: BuildRange): Promise<Uint8Array> => {
  const path = await resolveProgramFile(file, deps);
  const bytes = await deps.files.readAt(path, offset, length);
  if (bytes.length !== length) throw new BuildProofRefusal('a range goes past the end of its file');
  return bytes;
};

// A file system error names an absolute path, so only a refusal gives its own reason.
const reasonOf = (error: unknown): string => (
  error instanceof BuildProofRefusal ? error.message : 'a program file cannot be read'
);

const answerBuildProof = async (request: BuildProofRequest, deps: BuildProofDeps): Promise<BuildProofResult> => {
  if (!deps.packaged) return { ok: false, reason: 'an unpackaged development run has no build proof' };
  try {
    checkRequest(request, deps.maxTotalBytes);
    return { ok: true, hash: await rangesProofOf(request, readRangeWith(deps)) };
  } catch (error) {
    return { ok: false, reason: reasonOf(error) };
  }
};

export { answerBuildProof };
