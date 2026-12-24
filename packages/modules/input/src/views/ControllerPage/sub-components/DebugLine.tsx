/* @layer renderer-components @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import { Text } from '@drizztdourden08/tessera/primitives';
import type { ControllerInputState } from '../../../runtime/controller-input-store.type';

const DebugLine = ({ state }: { state: ControllerInputState }) => {
  const text = useText();
  const line = msg('input:controller.debugLine', {
    time: state.timestamp > 0 ? state.timestamp.toFixed(0) : '-',
    pressed: String(state.buttons.filter(Boolean).length),
    total: String(state.buttons.length),
    axes: state.axes.map((axis) => axis.toFixed(1)).join(','),
  });
  return <Text className="controller-page__debug">{text(line)}</Text>;
};

export { DebugLine };
