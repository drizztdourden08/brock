/* @layer core @kind test */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { buildOggOpus } from '../src/player/decode/ogg-opus';
import { parseMsu1 } from '../src/player/decode/parse-msu1';

const FRAMES = 100_000;

const msu1File = (): Uint8Array => {
  const bytes = new Uint8Array(8 + FRAMES * 4);
  const view = new DataView(bytes.buffer);
  bytes.set([0x4d, 0x53, 0x55, 0x31]);
  view.setUint32(4, 5, true);
  for (let i = 0; i < FRAMES; i += 1) {
    view.setInt16(8 + i * 4, i % 30_000, true);
    view.setInt16(10 + i * 4, -(i % 30_000), true);
  }
  return bytes;
};

const slowClock = (): void => {
  let now = 0;
  vi.spyOn(performance, 'now').mockImplementation(() => { now += 10; return now; });
};

const otherTaskRanDuring = async (work: Promise<unknown>): Promise<boolean> => {
  let done = false;
  let ranBefore = false;
  const { port1, port2 } = new MessageChannel();
  port1.onmessage = () => { ranBefore = !done; port1.close(); };
  port2.postMessage(null);
  await work;
  done = true;
  return ranBefore;
};

afterEach(() => { vi.restoreAllMocks(); });

describe('decoding in slices', { tags: ['critical'] }, () => {
  it('keeps every MSU-1 sample across the slices', async () => {
    const { channels: [left, right], loopSample } = await parseMsu1(msu1File());
    const expected = Float32Array.from({ length: FRAMES }, (_, i) => (i % 30_000) / 32_768);
    expect(loopSample).toBe(5);
    expect(left).toEqual(expected);
    expect(right?.[FRAMES - 1]).toBe(-(expected[FRAMES - 1] ?? 0));
  });

  it('lets other work run between the slices', async () => {
    slowClock();
    expect(await otherTaskRanDuring(parseMsu1(msu1File()))).toBe(true);
    const packets = Array.from({ length: 2000 }, () => ({ data: new Uint8Array(100), samples: 960 }));
    expect(await otherTaskRanDuring(buildOggOpus(packets, { channels: 2, preSkip: 0 }))).toBe(true);
  });
});
