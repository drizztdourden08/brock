/* @layer renderer-shell @kind hook */
import { useMemo } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import type { LogRow } from '@drizztdourden08/tessera/composites';
import { maskLine } from '../mask-line';
import { HIDDEN_TEXT } from '../streamer-mode.constants';
import { useSecrets } from './useSecrets';
import { useStreamerModeStore } from './useStreamerModeStore';

const useMaskedRows = (rows: LogRow[]): LogRow[] => {
  const hidden = useStreamerModeStore((state) => state.streamerMode);
  const secrets = useSecrets();
  const text = useText();

  return useMemo(() => {
    if (!hidden) return rows;
    const placeholder = text(HIDDEN_TEXT);
    return rows.map((row) => ({ ...row, message: maskLine(row.message, secrets, placeholder) }));
  }, [rows, hidden, secrets, text]);
};

export { useMaskedRows };
