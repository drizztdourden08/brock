/* @layer renderer-shell @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { StickCardState } from './StickCards.type';

const StickCardResult = (props: Pick<StickCardState, 'xItem' | 'yItem'>) => {
  const { xItem, yItem } = props;
  const text = useText();

  return (
    <Text as="p" className="hid-cal__desc hid-cal__stick-result">
      {text(msg('input:stick.axisX'))} {xItem?.result ?? '-'}<Box as="br" />{text(msg('input:stick.axisY'))} {yItem?.result ?? '-'}
    </Text>
  );
};

export { StickCardResult };
