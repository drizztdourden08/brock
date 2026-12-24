/* @layer renderer-shell @kind constants */
import type { WizardStep, WizardStepInfo } from './diagnostics-wizard.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const ALL_STEPS: readonly WizardStepInfo[] = [
  { step: 'intro', label: msg('input:tester.wizard.stepIntro') },
  { step: 'choose-controller', label: msg('input:tester.wizard.stepChoose') },
  { step: 'byte-capture', label: msg('input:tester.wizard.stepByte') },
  { step: 'positional-capture', label: msg('input:tester.wizard.stepPositional') },
  { step: 'summary', label: msg('input:tester.wizard.stepSummary') },
];

const COPY_LABELS = { idle: msg('input:tester.common.copyJson'), ok: msg('input:tester.common.copied'), error: msg('input:tester.common.failed') };
const SAVE_LABELS = { idle: msg('input:tester.wizard.writeDisk'), ok: msg('input:tester.common.saved'), error: msg('input:tester.common.failed') };

const PROBLEMS = {
  releasing: msg('input:tester.wizard.releasing'),
  releaseFailed: msg('input:tester.wizard.releaseFailed'),
  missingPad: msg('input:tester.wizard.missingPad'),
  pickPad: msg('input:tester.wizard.pickPad'),
  needCapture: msg('input:tester.wizard.needCapture'),
  restoring: msg('input:tester.wizard.restoring'),
};

const BUSY_HINTS: Partial<Record<WizardStep, Text>> = {
  'choose-controller': msg('input:tester.wizard.readingLayout'),
  intro: msg('input:tester.wizard.readingLayout'),
  'positional-capture': msg('input:tester.wizard.bringingBack'),
};

const DEFAULT_FINISH = { label: msg('input:tester.common.close'), icon: 'check' } as const;

const NO_ERRORS: Readonly<Record<string, string>> = {};

const RESTART_LABEL = msg('input:tester.wizard.restartOther');
const RESTART_SAME_LABEL = msg('input:tester.wizard.runAgain');

const LAYOUT_POLL_MS = 120;
const CLAIM_TIMEOUT_MS = 4000;
const SHUTDOWN_POLL_MS = 150;
const SETTLE_MS = 1500;

export {
  ALL_STEPS, BUSY_HINTS, CLAIM_TIMEOUT_MS, COPY_LABELS, DEFAULT_FINISH, LAYOUT_POLL_MS, NO_ERRORS, PROBLEMS, RESTART_LABEL, RESTART_SAME_LABEL, SAVE_LABELS, SETTLE_MS,
  SHUTDOWN_POLL_MS,
};
