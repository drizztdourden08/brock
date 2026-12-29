/* @layer renderer-shell @kind test */
// @vitest-environment happy-dom
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, it, vi } from 'vitest';
import type { DeviceEntry } from '../src/device.type';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

const device = vi.hoisted(() => ({ answer: (_entry: unknown): void => undefined }));

vi.mock('../src/views/InputTester/sub-components/diagnostics-wizard/behavior/restore-hold', () => ({ restoreHold: () => Promise.resolve() }));
vi.mock('../src/views/InputTester/sub-components/diagnostics-wizard/behavior/release-hold', () => ({ releaseHold: () => Promise.resolve() }));
vi.mock('../src/views/InputTester/sub-components/diagnostics-wizard/behavior/await-claimed-entry', () => ({
  awaitClaimedEntry: () => new Promise((resolve) => { device.answer = resolve; }),
}));

const { useLayoutCapture } = await import('../src/views/InputTester/sub-components/diagnostics-wizard/behavior/useLayoutCapture');

const entry: DeviceEntry = { deviceKey: 'a', vendorId: 1118, productId: 767, product: 'Pad', busType: 'usb', status: 'ready' };

const readLayout = async (leave: boolean) => {
  const seen: { api?: ReturnType<typeof useLayoutCapture> } = {};
  const Probe = () => {
    seen.api = useLayoutCapture();
    return null;
  };
  const root = createRoot(document.createElement('div'));
  act(() => root.render(createElement(Probe)));
  const read = seen.api?.capture('a');
  await act(() => Promise.resolve());
  if (leave) seen.api?.abandon();
  const captured = await act(async () => {
    device.answer(entry);
    return read;
  });
  const { stage, layout } = seen.api ?? {};
  act(() => root.unmount());
  return { captured, stage, layout };
};

describe('S1 leaving a step while the pad is being read', { tags: ['standard'] }, () => {
  it('gives the layout when the user waits', async () => {
    const { captured, stage } = await readLayout(false);
    expect(captured?.deviceKey).toBe('a');
    expect(stage).toBe('done');
  });

  it('drops the late layout when the user went back, so the wizard does not move on', async () => {
    expect(await readLayout(true)).toEqual({ captured: null, stage: 'idle', layout: null });
  });
});
