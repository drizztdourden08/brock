/* @layer electron-main @kind test */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { WebContents } from 'electron';
import { restUnseenPainting } from '../src/main/window/rest-unseen-painting';

type Created = (event: unknown, contents: WebContents) => void;

const created = vi.hoisted(() => [] as Created[]);

vi.mock('electron', () => ({
  app: { on: (name: string, listener: Created) => { if (name === 'web-contents-created') created.push(listener); } },
}));

const open = (offscreen: boolean): ReturnType<typeof vi.fn> => {
  const stopPainting = vi.fn();
  for (const listener of created) listener({}, { isOffscreen: () => offscreen, stopPainting } as never);
  return stopPainting;
};

beforeEach(() => {
  created.length = 0;
  restUnseenPainting();
});

describe('K1 painting of a hidden window', { tags: ['critical'] }, () => {
  it('stops for every offscreen page, also one opened later', () => {
    expect(open(true)).toHaveBeenCalledTimes(1);
    expect(open(true)).toHaveBeenCalledTimes(1);
  });

  it('goes on for a page in a shown window', () => {
    expect(open(false)).not.toHaveBeenCalled();
  });
});
