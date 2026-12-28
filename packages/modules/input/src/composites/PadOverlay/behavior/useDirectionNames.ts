/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { DIRECTION_NAMES } from '../PadOverlay.constants';
import type { DirectionNames } from '../PadOverlay.type';

const useDirectionNames = (given: DirectionNames = DIRECTION_NAMES): DirectionNames => {
  const { up, right, down, left } = given;
  return useMemo(() => ({ up, right, down, left }), [up, right, down, left]);
};

export { useDirectionNames };
