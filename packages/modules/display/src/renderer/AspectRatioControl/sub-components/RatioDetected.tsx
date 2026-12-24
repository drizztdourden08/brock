/* @layer renderer-shell @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { niceRatio } from '../../../aspect-ratio/index';
import type { RatioDetectedProps } from '../AspectRatioControl.type';

const RatioDetected = (props: RatioDetectedProps) => {
  const { detected, used, capped } = props;
  const text = useText();
  const nearDetected = niceRatio(detected);
  const nearUsed = niceRatio(used);
  const detectedRatio = { w: String(nearDetected.w), h: String(nearDetected.h) };
  const usedRatio = { w: String(nearUsed.w), h: String(nearUsed.h) };
  const calculated = capped ? msg('display:ratio.calculatedCapped', usedRatio) : msg('display:ratio.calculated', usedRatio);
  return (
    <Box className="aspect-ratio-control__custom">
      <Text className="aspect-ratio-control__detected">{text(msg('display:ratio.detected', detectedRatio))}</Text>
      <Text className={capped ? 'aspect-ratio-control__capped' : 'aspect-ratio-control__detected'}>
        {text(calculated)}
      </Text>
    </Box>
  );
};

export { RatioDetected };
