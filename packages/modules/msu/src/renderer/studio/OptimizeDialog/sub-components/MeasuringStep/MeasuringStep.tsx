/* @layer renderer-shell @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { MeasuringStepProps } from './MeasuringStep.type';

const MeasuringStep = (props: MeasuringStepProps) => {
  const { progress } = props;
  const t = useT();
  return (
    <Box className="msu-optimize__step">
      <Text className="msu-optimize__note">
        {progress === null
          ? t('msu:optimize.measuringStart')
          : t('msu:optimize.measuring', { name: progress.fileName, index: progress.index, total: progress.total })}
      </Text>
    </Box>
  );
};

export { MeasuringStep };
