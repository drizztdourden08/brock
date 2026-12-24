/* @layer renderer-shell @kind component */
import { useMemo } from 'react';
import { Stepper } from '@drizztdourden08/tessera/primitives';
import type { CalibrationStepIndicatorProps } from './calibration-parts.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const CalibrationStepIndicator = <K extends string,>(props: CalibrationStepIndicatorProps<K>) => {
  const text = useText();
  const { steps, current } = props;
  const stepperSteps = useMemo(() => steps.map((s) => ({ id: s.key, label: text(s.label) })), [steps, text]);
  return <Stepper steps={stepperSteps} currentId={current} label={text(msg('input:tester.cal.steps'))} />;
};

export { CalibrationStepIndicator };
