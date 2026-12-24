/* @layer renderer-shell @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Status } from '@drizztdourden08/tessera/primitives';
import { STATUS_LABEL } from './ControllerStatusBadge.constants';
import type { ControllerStatusBadgeProps } from './ControllerStatusBadge.type';

const ControllerStatusBadge = (props: ControllerStatusBadgeProps) => {
  const { status } = props;
  const text = useText();
  return <Status tone={status === 'ready' ? 'success' : 'warning'}>{text(STATUS_LABEL[status])}</Status>;
};

export { ControllerStatusBadge };
