/* @layer renderer-shell @kind component */
import { ProgressBar } from '@drizztdourden08/tessera/primitives';
import { PERCENT } from './calibration-parts.constants';
import type { SamplingProgressProps } from './calibration-parts.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const SamplingProgress = ({ progress }: SamplingProgressProps) => {
  const text = useText();
  return (
    <ProgressBar value={Math.round(progress * PERCENT)} max={PERCENT} label={text(msg('input:tester.cal.sampling'))} showValue />
  );
};

export { SamplingProgress };
