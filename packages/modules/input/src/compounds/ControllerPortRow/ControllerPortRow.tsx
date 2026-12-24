/* @layer renderer-shell @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { ControllerStatusBadge } from '../ControllerStatusBadge';
import { ControllerCapabilityBadges } from '../ControllerCapabilityBadges';
import type { ControllerPortRowProps } from './ControllerPortRow.type';
import './ControllerPortRow.css';

const ControllerPortRow = (props: ControllerPortRowProps) => {
  const { portNumber, status, busType, hasRumble, hasGyro, liveHint } = props;
  const text = useText();
  return (
    <Box className="controller-port-row">
      <Text className="controller-port-row__label">{text(msg('input:controller.port', { port: portNumber }))}</Text>
      <ControllerStatusBadge status={status} />
      <ControllerCapabilityBadges busType={busType} hasRumble={hasRumble} hasGyro={hasGyro} />
      {liveHint && <Text className="controller-port-row__live">{liveHint}</Text>}
    </Box>
  );
};

export { ControllerPortRow };
