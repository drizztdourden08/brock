/* @layer renderer-shell @kind types */
import type { SettingsOption } from '@drizztdourden08/tessera/composites';
import type { RatioCheck, RatioLimits } from '../../aspect-ratio/index';
import type { PRESET_GROUP_IDS } from './AspectRatioControl.constants';

interface AspectRatioChange {
  value: string;
  customW?: number;
  customH?: number;
}

interface AspectRatioControlProps {
  label: string;
  description?: string;
  value: string;
  options: SettingsOption[];
  presetOptions?: SettingsOption[];
  widePresets?: SettingsOption[];
  tallPresets?: SettingsOption[];
  descriptions?: Record<string, string>;
  recommendedValue?: string;
  recommendedNote?: string;
  customW: number;
  customH: number;
  limits: RatioLimits;
  letterbox?: boolean;
  disabled?: boolean;
  lockedMessage?: string;
  onChange: (change: AspectRatioChange) => void;
}

type PresetGroupId = (typeof PRESET_GROUP_IDS)[number];

type PresetGroups = Readonly<Record<PresetGroupId, SettingsOption[] | undefined>>;

interface RatioChangeParams {
  value: string;
  groups: PresetGroups;
  customW: number;
  customH: number;
  limits: RatioLimits;
  letterbox: boolean;
}

interface RatioPairParams {
  customW: number;
  customH: number;
  limits: RatioLimits;
  letterbox: boolean;
  onChange: (change: AspectRatioChange) => void;
}

interface RatioChoiceProps {
  id: string;
  title: string;
  description?: string;
  value: string;
  options: SettingsOption[];
  disabled: boolean;
  onChange: (value: string) => void;
}

interface RatioPairFieldsProps {
  w: number;
  h: number;
  check: RatioCheck;
  onWidth: (n: number) => void;
  onHeight: (n: number) => void;
  disabled?: boolean;
}

interface RatioDetectedProps {
  detected: number;
  used: number;
  capped: boolean;
}

export type {
  AspectRatioChange, AspectRatioControlProps, PresetGroupId, PresetGroups, RatioChangeParams, RatioPairParams,
  RatioChoiceProps, RatioPairFieldsProps, RatioDetectedProps,
};
