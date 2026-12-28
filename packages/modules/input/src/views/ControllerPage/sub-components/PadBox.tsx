/* @layer renderer-components @kind component */
import { useState } from 'react';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import { Card } from '@drizztdourden08/tessera/primitives';
import { PadOverlay } from '../../../composites/PadOverlay';
import { UnavailableControllerNotice } from '../../../compounds/UnavailableControllerNotice';
import type { BoxProps } from '../ControllerPage.type';

const PadBox = ({ page }: BoxProps) => {
  const { overlay, overlayState, name, addMapping } = page;
  const [grown, setGrown] = useState(false);
  const text = useText();
  return (
    <Card title={text(msg('input:controller.liveInput'))} fill={!grown} className="controller-page__pad">
      {overlay ? (
        <PadOverlay
          outline={overlay.outline}
          anchors={overlay.anchors}
          slots={overlay.slots}
          state={overlayState}
          directionNames={overlay.directionNames}
          label={name}
          onGrownChange={setGrown}
        />
      ) : (
        <UnavailableControllerNotice onAddMapping={addMapping} />
      )}
    </Card>
  );
};

export { PadBox };
