/* @layer electron-main @kind test */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { quitWith } from '../src/main/review/quit-with';

const shared = vi.hoisted(() => ({
  once: new Map<string, (...args: unknown[]) => void>(),
  calls: [] as string[],
}));

vi.mock('electron', () => ({
  app: {
    once: (name: string, handler: (...args: unknown[]) => void) => { shared.once.set(name, handler); },
    quit: () => { shared.calls.push('quit'); },
    exit: (code: number) => { shared.calls.push(`exit ${code}`); },
  },
}));

beforeEach(() => {
  vi.useFakeTimers();
  shared.once.clear();
  shared.calls.length = 0;
});

afterEach(() => {
  vi.useRealTimers();
});

describe('K1 a review run ends with its exit code', { tags: ['critical'] }, () => {
  it('sets the code at will-quit, before Electron fixes it at quit', () => {
    quitWith(1);
    expect(shared.calls).toEqual(['quit']);
    expect(shared.once.has('quit')).toBe(false);
    const preventDefault = vi.fn();
    shared.once.get('will-quit')?.({ preventDefault });
    expect(preventDefault).toHaveBeenCalledOnce();
    expect(shared.calls).toEqual(['quit', 'exit 1']);
  });

  it('still exits with the code when the quit never comes', () => {
    quitWith(1);
    vi.runAllTimers();
    expect(shared.calls).toEqual(['quit', 'exit 1']);
  });
});
