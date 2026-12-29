/* @layer electron-main @kind types */
import type { BuildProofOptions } from './build-proof/build-proof.type';
import type { MdnsFactory } from './lan/lan.type';

type RandomizerMainOptions = {
  mdns?: MdnsFactory;
  buildProof?: BuildProofOptions;
};

export type { RandomizerMainOptions };
