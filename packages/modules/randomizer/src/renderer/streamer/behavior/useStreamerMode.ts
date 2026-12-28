/* @layer renderer-shell @kind hook */
import { useCallback } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { maskedValue } from '../masked-value';
import type { StreamerMode } from '../streamer-mode.type';
import { useStreamerModeStore } from './useStreamerModeStore';

const useStreamerMode = (): StreamerMode => {
  const hidden = useStreamerModeStore((state) => state.streamerMode);
  const text = useText();
  const masked = useCallback((value: string) => (hidden ? maskedValue(value, text) : value), [hidden, text]);
  return { hidden, inputType: hidden ? 'password' : 'text', masked };
};

export { useStreamerMode };
