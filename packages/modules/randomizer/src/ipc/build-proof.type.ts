/* @layer core @kind types */
import type { BuildRange } from '@drizztdourden08/archipelia-lobby-protocol';

type BuildProofRequest = {
  id: string;
  nonce: string;
  ranges: BuildRange[];
};

type BuildProofResult =
  | { ok: true; hash: string }
  | { ok: false; reason: string };

export type { BuildProofRequest, BuildProofResult };
