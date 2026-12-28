/* @layer renderer-shell @kind component */
import { useSafeAreaInsets } from '@drizztdourden08/brock-react';
import { Box, Small, Text } from '@drizztdourden08/tessera/primitives';
import { PRESET_GROUP_IDS } from './AspectRatioControl.constants';
import type { AspectRatioControlProps } from './AspectRatioControl.type';
import { useAspectRatioView } from './behavior/useAspectRatioView';
import { RatioChoice } from './sub-components/RatioChoice';
import { RatioDetected } from './sub-components/RatioDetected';
import { RatioPairFields } from './sub-components/RatioPairFields';
import './AspectRatioControl.css';

const AspectRatioControl = (props: AspectRatioControlProps) => {
  const { label, value, options, recommendedNote } = props;
  useSafeAreaInsets();
  const { pair, groups, mainValue, handleMain, handlePreset, text, readout, showRecommended, disabled, lockedNote } = useAspectRatioView(props);

  return (
    <Box className="aspect-ratio-control">
      <RatioChoice id="mode" title={label} description={text} value={mainValue} options={options} disabled={disabled} onChange={handleMain} />
      {lockedNote !== undefined && <Small tone="dim">{lockedNote}</Small>}
      {PRESET_GROUP_IDS.map((id) => {
        const groupOptions = groups[id];
        const title = options.find((option) => option.value === id)?.label ?? label;
        return mainValue === id && groupOptions && (
          <RatioChoice key={id} id={id} title={title} value={value} options={groupOptions} disabled={disabled} onChange={handlePreset} />
        );
      })}
      <Box className="aspect-ratio-control__body">
        {showRecommended && <Text className="aspect-ratio-control__recommended">{recommendedNote}</Text>}
        {readout && <RatioDetected detected={readout.detected} used={readout.used} capped={readout.capped} />}
        {value === 'custom' && (
          <RatioPairFields w={pair.w} h={pair.h} check={pair.check} onWidth={pair.handleWidth} onHeight={pair.handleHeight} disabled={disabled} />
        )}
      </Box>
    </Box>
  );
};

export { AspectRatioControl };
