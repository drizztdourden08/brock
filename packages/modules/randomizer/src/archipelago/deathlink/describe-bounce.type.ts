/* @layer core @kind types */
import type { Message } from '@drizztdourden08/brock-core/i18n';
interface BounceDescription {
  source: unknown;
  name: string;
  nameText?: Message;
  why: string;
}

export type { BounceDescription };
