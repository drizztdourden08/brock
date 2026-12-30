/* @layer core @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';

interface RatioLimits {
  min: number;
  max: number;
}

interface RatioCheck {
  valid: boolean;
  ratio: number;
  error?: Text;
}

interface RatioReadout {
  detected: number;
  used: number;
  capped: boolean;
}

interface RatioPair {
  w: number;
  h: number;
}

interface LandscapePair {
  long: number;
  short: number;
  portrait: boolean;
}

interface RatioValueInput {
  customW: number;
  customH: number;
  limits: RatioLimits;
  letterbox?: boolean;
  keepOrientation?: boolean;
}

export type { RatioLimits, RatioCheck, RatioReadout, RatioPair, LandscapePair, RatioValueInput };
