/* @layer renderer-shell @kind types */
import type { ReactNode, RefObject } from 'react';
import type { IconName } from '@drizztdourden08/tessera/primitives';
import type { DeviceEntry } from '../../../../device.type';
import type { ResolvedDevice } from '../../../../family';
import type { HidControllerMap, HidWizardHandle } from '../HidCalibrationWizard';
import type { PositionalCaptureRecord } from './positional-capture/positional-capture.type';
import type { useDiagnosticsWizardState } from './behavior/useDiagnosticsWizardState';
import type { Text } from '@drizztdourden08/brock-core/i18n';

type WizardStep = 'intro' | 'choose-controller' | 'byte-capture' | 'positional-capture' | 'summary';

interface WizardStepInfo {
  step: WizardStep;
  label: Text;
}

type HoldTransitionStatus = 'pending' | 'done' | 'error';

type LayoutStage = 'idle' | 'starting' | 'fetching' | 'stopping' | 'done' | 'error';

interface CapturedLayout {
  deviceKey: string;
  entry: DeviceEntry;
  resolved: ResolvedDevice;
}

interface ChooserDevice {
  deviceKey: string;
  vendorId: number;
  productId: number;
  name?: string;
  mapping?: string;
  product: string;
  busType: DeviceEntry['busType'];
  hasByteCapability: boolean;
  sdlId?: number;
  guid?: string;
  hasGyro?: boolean;
  hasRumble?: boolean;
}

interface NameLookupParams {
  deviceKey?: string;
  vendorId?: number;
  productId?: number;
}

interface SummaryPayload {
  createdAt: number;
  byteCapture: HidControllerMap | null;
  positionalCapture: PositionalCaptureRecord[];
}

interface UseWizardNavigationProps {
  hasByteCapability: boolean;
  hasChooser: boolean;
  step: WizardStep;
  setStep: (step: WizardStep) => void;
}

interface UseChooserSelectionParams {
  open: boolean;
  step: WizardStep;
  chooserDevices: readonly ChooserDevice[];
  initialDeviceKey?: string | null;
  preselected: boolean;
}

interface UseWizardProfilesParams {
  selectedChooser: ChooserDevice | null;
  liveDeviceEntry: DeviceEntry | null;
  capturedLayout: CapturedLayout | null;
}

interface UseDiagnosticsWizardStateProps {
  open: boolean;
  onComplete?: (map: HidControllerMap) => void;
  initialDeviceKey?: string | null;
  preselected?: boolean;
}

type DiagnosticsWizardState = ReturnType<typeof useDiagnosticsWizardState>;

type ProblemSource = Pick<DiagnosticsWizardState, 'step' | 'releaseStatus' | 'restoreStatus' | 'preselected' | 'deviceKey'>;

type BusySource = Pick<DiagnosticsWizardState, 'layoutStage' | 'step' | 'restoreStatus'>;

type RunResultSource = Pick<DiagnosticsWizardState, 'deviceKey' | 'capturedLayout' | 'mapping' | 'byteCapture' | 'positionalRecords'>;

type AdvanceSource = Pick<DiagnosticsWizardState, 'step' | 'preselected' | 'confirmChoice' | 'goNext'>;

interface DiagnosticsValues {
  deviceKey: string | null;
}

interface FinishLook {
  label: string;
  icon: IconName;
}

interface DiagnosticsApiInput {
  wizard: DiagnosticsWizardState;
  capturedCount: number;
  summaryActions: ReactNode;
  finishLook: FinishLook;
  onByteCaptureNext: () => void;
  onFinish: () => void;
}

interface DiagnosticsStepDefsInput {
  steps: readonly WizardStepInfo[];
  summaryActions: ReactNode;
  finishLook: FinishLook;
  text: (value: Text) => string;
}

interface DiagnosticsFlowBodyProps {
  wizard: DiagnosticsWizardState;
  wizardRef: RefObject<HidWizardHandle | null>;
  onCapturedCountChange: (count: number) => void;
}

export type {
  AdvanceSource, BusySource, ProblemSource, RunResultSource,
  CapturedLayout, ChooserDevice, DiagnosticsApiInput, DiagnosticsFlowBodyProps, DiagnosticsStepDefsInput, DiagnosticsValues, DiagnosticsWizardState, FinishLook,
  HoldTransitionStatus, LayoutStage, NameLookupParams, SummaryPayload,
  UseChooserSelectionParams, UseDiagnosticsWizardStateProps, UseWizardNavigationProps, UseWizardProfilesParams,
  WizardStep, WizardStepInfo,
};
