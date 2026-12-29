/* @layer renderer-shell @kind hook */
import { useCallback, useRef, useState } from 'react';
import { resolveDeviceFromEntry } from '../../../../../runtime/resolve-device';
import { releaseHold } from './release-hold';
import { restoreHold } from './restore-hold';
import type { CapturedLayout, LayoutStage } from '../diagnostics-wizard.type';
import { awaitClaimedEntry } from './await-claimed-entry';

const useLayoutCapture = () => {
  const [stage, setStage] = useState<LayoutStage>('idle');
  const [layout, setLayout] = useState<CapturedLayout | null>(null);
  const run = useRef(0);

  const capture = useCallback(async (deviceKey: string): Promise<CapturedLayout | null> => {
    const started = run.current;
    const abandoned = (): boolean => run.current !== started;
    setStage('starting');
    try {
      await restoreHold();
      setStage('fetching');
      const entry = await awaitClaimedEntry(deviceKey);
      setStage('stopping');
      await releaseHold();
      if (abandoned()) { setStage('idle'); return null; }
      if (!entry) { setStage('error'); return null; }
      const captured: CapturedLayout = { deviceKey, entry, resolved: resolveDeviceFromEntry(entry) };
      setLayout(captured);
      setStage('done');
      return captured;
    } catch {
      await releaseHold().catch(() => undefined);
      setStage(abandoned() ? 'idle' : 'error');
      return null;
    }
  }, []);

  const abandon = useCallback(() => { run.current += 1; }, []);

  const reset = useCallback(() => { setStage('idle'); setLayout(null); }, []);

  return { stage, layout, capture, abandon, reset };
};

export { useLayoutCapture };
