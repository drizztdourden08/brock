/* @layer core @kind types */
import type { MsuPackManifest } from '../types';
import type { EntryWalk } from '../archive';

interface MsulPack {
  manifest: MsuPackManifest;
  walkFiles: EntryWalk;
}

export type { MsulPack };
